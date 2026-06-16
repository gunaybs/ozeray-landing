import { WHATSAPP_PHONE } from "./config";
import { QUESTIONS, getOption, type Answers } from "./questions";
import type { ScoreResult } from "./scoring";

export type ContactMethod = "whatsapp" | "phone" | "email";

export interface ContactInfo {
  fullName: string;
  phone: string;
  email: string;
  preferredMethod: ContactMethod;
}

/** Reklam takibi için URL'den toplanan parametreler. */
export interface Attribution {
  leadSource: string;
  campaignName: string;
  adSet: string;
  adName: string;
  utmSource: string;
  utmCampaign: string;
  utmContent: string;
}

/** Zoho CRM'e gidecek tam lead gövdesi. */
export interface LeadPayload extends ContactInfo, Attribution {
  // İnsan-okur cevap değerleri
  lifestyle: string;
  investmentGoal: string;
  criterion: string;
  timing: string;
  budget: string;
  // Sonuç
  recommendedProject: string;
  investorProfile: string;
  // Ham cevaplar (analitik için)
  rawAnswers: Answers;
  submittedAt: string;
}

const CRM_FIELD_LABEL: Record<string, keyof LeadPayload> = {
  lifestyle: "lifestyle",
  investmentGoal: "investmentGoal",
  criterion: "criterion",
  timing: "timing",
  budget: "budget",
};

/** Cevapların okunabilir değerlerini CRM alanlarına eşler. */
export function answersToCrmValues(answers: Answers) {
  const out: Record<string, string> = {};
  for (const q of QUESTIONS) {
    const opt = getOption(q.id, answers[q.id]);
    const field = CRM_FIELD_LABEL[q.crmField];
    if (opt && field) out[field] = opt.value;
  }
  return out as Record<keyof typeof CRM_FIELD_LABEL, string>;
}

/** URL'den UTM ve Meta parametrelerini toplar. */
export function readAttribution(): Attribution {
  if (typeof window === "undefined") {
    return emptyAttribution();
  }
  const p = new URLSearchParams(window.location.search);
  const g = (k: string) => p.get(k) ?? "";
  return {
    leadSource: g("utm_source") || "Meta Ads",
    campaignName: g("utm_campaign") || g("campaign_name"),
    adSet: g("adset_name") || g("utm_term"),
    adName: g("ad_name"),
    utmSource: g("utm_source"),
    utmCampaign: g("utm_campaign"),
    utmContent: g("utm_content"),
  };
}

function emptyAttribution(): Attribution {
  return {
    leadSource: "Meta Ads",
    campaignName: "",
    adSet: "",
    adName: "",
    utmSource: "",
    utmCampaign: "",
    utmContent: "",
  };
}

export function buildLeadPayload(
  contact: ContactInfo,
  answers: Answers,
  result: ScoreResult,
  attribution: Attribution
): LeadPayload {
  const vals = answersToCrmValues(answers);
  const recommended = result.isAgent
    ? "Özeray Agent Partner Programı"
    : result.project?.name ?? "";
  return {
    ...contact,
    ...attribution,
    lifestyle: vals.lifestyle ?? "",
    investmentGoal: vals.investmentGoal ?? "",
    criterion: vals.criterion ?? "",
    timing: vals.timing ?? "",
    budget: vals.budget ?? "",
    recommendedProject: recommended,
    investorProfile: result.profile.name,
    rawAnswers: answers,
    submittedAt: new Date().toISOString(),
  };
}

/**
 * Sonuç ekranındaki WhatsApp CTA'sı için ön-doldurulmuş mesaj linki.
 * Mesaj, danışmanın leadi tanıyarak doğru projeyle dönmesini sağlar.
 */
export function buildWhatsAppLink(
  result: ScoreResult,
  contact?: Partial<ContactInfo>
): string {
  const project = result.isAgent
    ? "Agent Partner Programı"
    : result.project?.name ?? "";
  const name = contact?.fullName ? ` Ben ${contact.fullName}.` : "";
  const message =
    `Merhaba, Yatırım Rehberi'ni tamamladım.${name} ` +
    `Profilim: ${result.profile.name}. ` +
    `Önerilen proje: ${project}. ` +
    `Fiyat listesi ve ödeme planı hakkında bilgi alabilir miyim?`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
