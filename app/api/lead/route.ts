import { NextResponse } from "next/server";

/**
 * Lead alma uç noktası.
 * Şu an gövdeyi doğrular ve loglar; Zoho CRM bağlantısı için aşağıdaki
 * `sendToZoho` fonksiyonunu ortam değişkenleriyle doldurmanız yeterli.
 *
 * Zoho akışı:
 *  1) Self Client / Server-based app ile refresh_token alın.
 *  2) Aşağıda access_token'ı refresh_token ile yenileyin.
 *  3) Leads modülüne POST edin (alan eşlemesi `mapToZoho` içinde).
 */

interface LeadBody {
  fullName?: string;
  phone?: string;
  email?: string;
  preferredMethod?: string;
  recommendedProject?: string;
  investorProfile?: string;
  [k: string]: unknown;
}

export async function POST(req: Request) {
  let body: LeadBody;
  try {
    body = (await req.json()) as LeadBody;
  } catch {
    return NextResponse.json({ ok: false, error: "Geçersiz istek." }, { status: 400 });
  }

  if (!body.fullName || !body.phone) {
    return NextResponse.json(
      { ok: false, error: "Ad Soyad ve telefon zorunludur." },
      { status: 422 }
    );
  }

  try {
    await sendToZoho(body);
  } catch (err) {
    // Lead kaybını önlemek için yedek loglama (üretimde bir kuyruğa/DB'ye yazın).
    console.error("[lead] Zoho gönderimi başarısız:", err);
    console.info("[lead] Yedek kayıt:", JSON.stringify(body));
  }

  return NextResponse.json({ ok: true });
}

/** Zoho Leads modülü alan eşlemesi. */
function mapToZoho(body: LeadBody) {
  const [firstName, ...rest] = String(body.fullName ?? "").trim().split(" ");
  return {
    Last_Name: rest.join(" ") || firstName || "Lead",
    First_Name: rest.length ? firstName : "",
    Phone: body.phone,
    Email: body.email,
    Lead_Source: body.leadSource ?? "Meta Ads",
    // Özel alanlar (Zoho'da bu API adlarıyla oluşturun):
    Preferred_Contact_Method: body.preferredMethod,
    Investment_Goal: body.investmentGoal,
    Lifestyle_Preference: body.lifestyle,
    Key_Criterion: body.criterion,
    Timing: body.timing,
    Budget_Range: body.budget,
    Recommended_Project: body.recommendedProject,
    Investor_Profile: body.investorProfile,
    Campaign_Name: body.campaignName,
    Ad_Set: body.adSet,
    Ad_Name: body.adName,
    UTM_Source: body.utmSource,
    UTM_Campaign: body.utmCampaign,
    UTM_Content: body.utmContent,
  };
}

async function sendToZoho(body: LeadBody): Promise<void> {
  const refreshToken = process.env.ZOHO_REFRESH_TOKEN;
  const clientId = process.env.ZOHO_CLIENT_ID;
  const clientSecret = process.env.ZOHO_CLIENT_SECRET;
  const dc = process.env.ZOHO_DC ?? "eu"; // eu | com | in | com.au

  if (!refreshToken || !clientId || !clientSecret) {
    // Kimlik bilgileri yoksa entegrasyonu atla (geliştirme modu).
    console.info("[lead] Zoho yapılandırılmadı, yalnızca loglanıyor.");
    return;
  }

  const tokenRes = await fetch(
    `https://accounts.zoho.${dc}/oauth/v2/token?` +
      new URLSearchParams({
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: "refresh_token",
      }),
    { method: "POST" }
  );
  const token = (await tokenRes.json()) as { access_token?: string };
  if (!token.access_token) throw new Error("Zoho access_token alınamadı.");

  const crmRes = await fetch(`https://www.zohoapis.${dc}/crm/v5/Leads`, {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${token.access_token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [mapToZoho(body)] }),
  });

  if (!crmRes.ok) {
    throw new Error(`Zoho CRM hata: ${crmRes.status}`);
  }
}
