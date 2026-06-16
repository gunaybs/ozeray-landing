# Özeray Development — Yatırım Rehberi

Meta Ads trafiğini, klasik lead formu yerine **30 saniyelik premium yatırım danışmanlığı deneyimi** ile daha kaliteli yatırım leadlerine dönüştüren, mobil öncelikli, oyunlaştırılmış ama kurumsal bir landing page.

> Kullanıcı "form dolduruyorum" değil, **"bana özel yatırım danışmanlığı alıyorum"** hisseder.

Teknoloji: **Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion**

---

## 1. Hızlı Başlangıç

```bash
npm install
cp .env.example .env.local   # değerleri doldurun (Windows: copy)
npm run dev                  # http://localhost:3000
npm run build && npm start   # üretim
```

Görseller `public/images/` altında, gerçek Özeray render'larıyla **aynı dosya adıyla** değiştirilmeye hazırdır.

---

## 2. UX Akışı (App-like, scroll yok)

```
HERO ─▶ SORU 1 ─▶ SORU 2 ─▶ SORU 3 ─▶ SORU 4 ─▶ SORU 5 ─▶ İLETİŞİM ─▶ ANALİZ (2.7 sn) ─▶ SONUÇ
  │        └── her seçimde otomatik yumuşak geçiş (slide-left) ──┘            │              │
  │                                                                          │     WhatsApp / Fiyat / Broşür
 CTA: "Yatırım Profilimi Oluştur"                              Lead → /api/lead → Zoho CRM
```

- Tek ekranda tek soru, üstte `Adım X / 5` progress bar.
- Seçim yapılınca kart büyür (scale 1.03) + altın border glow → ~320 ms sonra otomatik geçiş.
- İletişim ekranı "form" değil, **"sonucu hazırlama" adımı** olarak konumlanır.
- Analiz ekranı 2.7 sn premium bekleme (harita ışık noktaları + rota + dönen halka).
- Sonuç ekranında profil + önerilen proje reveal + CTA'lar.

### Mobile-first wireframe (kavramsal)

```
┌───────────────┐  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│  ● Özeray     │  │ ‹  Adım 1/5 ▓░│  │ ‹  ✓ tamamlandı│  │   ◜◝ analiz   │
│               │  │               │  │               │  │  • • • harita │
│  Yatırım      │  │ Soru 1        │  │ Bilgilerinizi │  │  ◟◞           │
│  Rehberi      │  │ İdeal yaşam?  │  │ paylaşın      │  │ "profiliniz   │
│               │  │ ┌───────────┐ │  │ [Ad Soyad]    │  │  oluşturuluyor│
│ alt başlık... │  │ │🌊 Deniz...│ │  │ [Telefon]     │  └───────────────┘
│               │  │ ├───────────┤ │  │ [E-posta]     │         │
│ [Profilimi    │  │ │🍃 Doğa... │ │  │ WA│Tel│Mail   │         ▼
│  Oluştur ▸]   │  │ ├───────────┤ │  │ [Profilimi    │  ┌───────────────┐
│               │  │ │✨ Sosyal..│ │  │  Gör ▸]       │  │ Profiliniz:   │
│ 🛡 ~30 saniye │  │ └───────────┘ │  │ 🛡 KVKK metni │  │ Deniz Yatırım.│
│               │  │   (oto-geçiş) │  │               │  │ ┌──proje────┐ │
└───────────────┘  └───────────────┘  └───────────────┘  │ │ Aurora Bay│ │
                                                          │ └───────────┘ │
                                                          │ ✓ Neden...    │
                                                          │ [WhatsApp]    │
                                                          │ Fiyat│Broşür  │
                                                          └───────────────┘
```

---

## 3. Bileşen Yapısı

```
app/
  layout.tsx          → fontlar (Inter + Cormorant), metadata, Meta Pixel
  page.tsx            → <Guide/>
  globals.css         → glass, btn-primary, field, animasyon tercihleri
  api/lead/route.ts   → lead alma + Zoho CRM eşlemesi
components/
  Guide.tsx           → durum makinesi (hero→sorular→iletişim→analiz→sonuç) + Pixel/lead tetikleyici
  Background.tsx      → ambient gradient + hareketli ışık kümeleri
  Hero.tsx            → fade+scale, parallax görsel, glow CTA
  ProgressBar.tsx     → animasyonlu genişlik
  QuestionScreen.tsx  → tek soru ekranı + slide geçiş
  OptionCard.tsx      → seçim kartı (scale 1.03, border glow, check)
  ContactScreen.tsx   → 4 alan + iletişim yöntemi + KVKK metni
  AnalysisScreen.tsx  → harita ışık noktaları + rota + dönen halka
  ResultScreen.tsx    → profil + proje kart reveal + CTA hiyerarşisi
  Icon.tsx            → hafif çizgi ikon seti
  MetaPixel.tsx       → Pixel base kodu (env varsa)
lib/
  projects.ts         → 4 projenin gerçek verisi (ozeraydevelopments.com)
  questions.ts        → 5 soru + her seçeneğin puan haritası + CRM alanı
  scoring.ts          → skorlama + eşitlik kırma algoritması
  profiles.ts         → 6 yatırımcı profili + çözümleme
  lead.ts             → CRM payload, UTM toplama, WhatsApp link üretimi
  analytics.ts        → tipli Meta Pixel olay katmanı
  config.ts           → WhatsApp/telefon/e-posta/Pixel + Agent çıktısı
```

---

## 4. Proje Eşleştirme (Skorlama Algoritması)

Her cevap projelere puan ekler (`lib/questions.ts` içindeki `scores`). En yüksek puanlı sonuç gösterilir.

| Sinyal | Puan |
|---|---|
| Deniz manzarası | Aurora Bay +3, Exquisite +1 |
| Doğa & sakinlik | Carob Hill +3, Greenville +1 |
| Aile odaklı çevre | Greenville +3, Carob Hill +1 |
| Prestijli yaşam | Exquisite +3 |
| Kira geliri | Aurora Bay +3, Exquisite +1 |
| Değer artışı | Carob Hill +2, Aurora Bay +1, Greenville +1 |
| Yüksek bütçe (£500K+) | Exquisite +3 |
| İş ortaklığı | **Agent Partner +5** (baskın) |

**Eşitlik kırma** (`scoring.ts > tieBreakPriority`): puanlar eşitse **bütçe ve yatırım hedefi** belirleyicidir. Örn. yüksek bütçe/kalite → Exquisite öne; kira/tatil → Aurora; değer artışı → Carob Hill; düşük bütçe → Carob/Greenville.

### Sonuç (profil) varyasyonları

| # | Profil | Sonuç |
|---|---|---|
| 1 | Deniz Yaşamı Yatırımcısı | Aurora Bay |
| 2 | Kira Getirisi Odaklı Yatırımcı | Aurora Bay (hedef = kira) |
| 3 | Doğa ve Değer Artışı Yatırımcısı | Carob Hill |
| 4 | Aile Yaşamı Odaklı Alıcı | Greenville |
| 5 | Premium Yaşam Arayan Alıcı | Exquisite |
| 6 | Agent / Partner Adayı | Özeray Agent Partner Programı |

> Aurora Bay, yatırım hedefi "kira geliri" ise Profil 2'ye, değilse Profil 1'e ayrışır (`profiles.ts > resolveProfile`).

---

## 5. Tüm Ekran Metinleri

**Hero:** Başlık "Yatırım Rehberi" · Alt başlık "Yaşam tarzınıza, bütçenize ve yatırım hedeflerinize en uygun Özeray projesini keşfedin." · Güven "Yaklaşık 30 saniyede yatırım profilinizi oluşturun." · CTA "Yatırım Profilimi Oluştur".

**Sorular:** `lib/questions.ts` (5 soru, 23 seçenek) — birebir brief'teki metinler.

**İletişim:** Başlık "Yatırım profilinizi hazırlayabilmemiz için bilgilerinizi paylaşın." · Alt metin + KVKK "Bilgileriniz yalnızca Özeray Development projeleri hakkında sizinle iletişime geçmek için kullanılacaktır." · Buton "Yatırım Profilimi Gör".

**Analiz:** "Tercihleriniz analiz ediliyor..." → "Yatırım profiliniz oluşturuluyor..." → "Size en uygun Özeray projesi seçiliyor..."

**Sonuç:** Profil adı + açıklama, "Size En Uygun Özeray Projesi", proje açıklaması, "Neden bu proje?" 4 madde, düşük baskılı CTA ("Hemen satın al" değil "detayları al" dili).

---

## 6. Tailwind Tasarım Sistemi (`tailwind.config.ts`)

| Token | Değer | Kullanım |
|---|---|---|
| `ink` | `#0A0F1A` | Ana gece-mavisi zemin |
| `champagne` | `#C9A35B` | Altın aksan, ana CTA, glow |
| `aqua` | `#5FD3C4` | Akdeniz turkuazı vurgu, ikonlar |
| `cloud` | `#F4F1EA` | Sıcak beyaz metin |
| `muted` | `#9AA6B8` | İkincil metin |

- Fontlar: gövde **Inter**, başlık **Cormorant Garamond** (premium serif).
- Hazır sınıflar: `.glass` (glassmorphism), `.btn-primary`, `.btn-ghost`, `.field`, `.eyebrow`.
- Gölgeler: `shadow-glow` (altın), `shadow-glow-aqua`, `shadow-card`.
- Layout: tüm ekranlar `max-w-md` + `min-h-[100dvh]`, tek elle mobil kullanım için CTA'lar alt-erişilebilir.

---

## 7. Framer Motion Animasyonları

| Efekt | Nerede |
|---|---|
| Hero fade + scale + parallax | `Hero.tsx` (`scale 1.12→1`, stagger children) |
| Soru kartı stagger | `QuestionScreen.tsx` (`staggerChildren: 0.06`) |
| Seçili kart scale 1.03 + glow | `OptionCard.tsx` (`animate scale`, `shadow-glow`) |
| Step slide-left geçiş | `QuestionScreen.tsx` (`x: 40 → 0 → -40` + `AnimatePresence mode="wait"`) |
| Progress bar animated width | `ProgressBar.tsx` (spring) |
| Harita rota + ışık noktaları | `AnalysisScreen.tsx` (`pathLength`, pulsing circles) |
| Sonuç kart reveal (flip) | `ResultScreen.tsx` (`rotateX 12→0`, perspektif) |
| CTA micro pulse glow | `animate-pulse-glow` (config keyframe) |
| Ambient gradient hareketi | `Background.tsx` (18–22 sn döngü) |

Animasyonlar **yavaş ve premium** (ease `[0.22,1,0.36,1]`), `prefers-reduced-motion` desteklenir (globals.css).

---

## 8. Görsel Asset Listesi

`ozeraydevelopments.com` proje sayfalarından indirilen **gerçek** cover render'ları kullanıldı:

| Dosya | Kaynak | Kullanım |
|---|---|---|
| `public/images/hero.jpg` | Aurora Bay infinity villa iç görsel | Hero arka plan |
| `public/images/projects/aurora-bay.jpg` | Aurora-Bay-cover | Sonuç kartı |
| `public/images/projects/carob-hill.jpg` | Carob-Hill-cover | Sonuç kartı |
| `public/images/projects/greenville.jpg` | Greenville-cover | Sonuç kartı |
| `public/images/projects/exquisite.jpg` | Exquisite-cover | Sonuç kartı + Agent |
| `public/images/logo.svg` | Özeray beyaz logo | (opsiyonel) |
| `public/images/map.png` | bgmap | (opsiyonel harita) |

> Daha yüksek çözünürlük için aynı dosya adlarını üzerine yazmanız yeterli. `next.config.mjs` ayrıca `ozeraydevelopments.com` uzak görsellerine de izin verir.

---

## 9. Meta Pixel Olay Planı (`lib/analytics.ts`)

| Olay | Tetikleyici | Tür |
|---|---|---|
| `PageView` | Sayfa yüklenir | Standart (otomatik) |
| `ViewContent` | Rehber başlatılır | Standart |
| `StartInvestmentGuide` | Hero CTA | Özel |
| `AnswerQuestion1..5` | Her soru cevabı | Özel (`question`, `answer` param) |
| `SubmitContact` | İletişim gönderimi | Özel (`method`) |
| `ViewResult` | Sonuç gösterimi | Özel (`project`, `profile`) |
| `ClickWhatsApp` | Ana WhatsApp CTA | Özel |
| `RequestPriceList` | Fiyat listesi | Özel |
| `RequestBrochure` | Broşür isteği | Özel |

**Optimizasyon önerisi:** Kampanyayı önce `StartInvestmentGuide` (üst huni) ile başlatın, veri biriktikçe `SubmitContact` veya `ViewResult` (kaliteli lead) için optimize edin. `RequestPriceList` en sıcak sinyaldir.

---

## 10. Zoho CRM Entegrasyonu (`app/api/lead/route.ts`)

Lead `POST /api/lead` ile gönderilir; aşağıdaki alanlar Zoho **Leads** modülüne eşlenir (`mapToZoho`):

`Ad Soyad → First/Last_Name` · `Phone` · `Email` · `Preferred_Contact_Method` · `Investment_Goal` · `Lifestyle_Preference` · `Key_Criterion` · `Timing` · `Budget_Range` · `Recommended_Project` · `Investor_Profile` · `Lead_Source` · `Campaign_Name` · `Ad_Set` · `Ad_Name` · `UTM_Source` · `UTM_Campaign` · `UTM_Content`

**Kurulum:** Zoho Self Client ile `refresh_token` alın → `.env.local`'a `ZOHO_CLIENT_ID/SECRET/REFRESH_TOKEN/DC` girin. Kimlik bilgileri yoksa lead güvenle loglanır (kayıp olmaz). Özel alanları Zoho'da bu API adlarıyla oluşturun.

---

## 11. WhatsApp CTA Mantığı (`lib/lead.ts > buildWhatsAppLink`)

Sonuç ekranındaki ana CTA, danışmanın leadi tanıyarak doğru projeyle dönmesini sağlayan **ön-doldurulmuş** mesaj üretir:

```
https://wa.me/<NEXT_PUBLIC_WHATSAPP_PHONE>?text=<mesaj>
"Merhaba, Yatırım Rehberi'ni tamamladım. Ben <Ad>. Profilim: <Profil>.
 Önerilen proje: <Proje>. Fiyat listesi ve ödeme planı hakkında bilgi alabilir miyim?"
```

CTA hiyerarşisi (CRO): **WhatsApp (ana, yeşil)** > Fiyat Listesi / Broşür (ikincil) > Telefon / E-posta (üçüncül).

---

## 12. CRO Kuralları (uygulandı)

- İlk ekranda iletişim istenmez; 5 sorudan sonra kullanıcı süreci tamamlanmış hisseder.
- İletişim ekranı "sonuç almak için gerekli adım" olarak konumlanır.
- Fiyat listesi ve ödeme planı **sonuçtan sonra** vaat edilir.
- Düşük satış baskısı: "detayları al" dili, "satın alma yükümlülüğünüz yoktur" mikro metni.
- Güven mikro metinleri (KVKK, ~30 saniye, kalkan ikonları).

---

## 13. Vercel Deploy

1. Repoyu GitHub'a push edin → Vercel'de **Import Project** (Next.js otomatik algılanır).
2. **Environment Variables** ekleyin (`.env.example`'daki tüm anahtarlar). `NEXT_PUBLIC_*` istemci tarafıdır; `ZOHO_*` gizli (server) kalır.
3. Production domain: `yatirim.ozeraydevelopments.com` (alt alan adı önerilir) → `NEXT_PUBLIC_SITE_URL` olarak da girin.
4. Meta reklamlarında landing URL'sine UTM ekleyin:
   `?utm_source=meta&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&adset_name={{adset.name}}`
   (UTM'ler otomatik toplanır ve CRM'e yazılır.)

---

## 14. Müşteriye Demo Gösterme Planı

1. **Telefonda aç** — mobil-first deneyim asıl etki burada (QR ile Vercel preview).
2. **3 farklı persona ile akışı geçin** — örn. (deniz+kira+£300K → Aurora), (doğa+değer+£100K → Carob), (prestij+£500K → Exquisite); her seferinde farklı sonuç çıktığını gösterin.
3. **Analiz anını vurgulayın** — "form" değil "danışmanlık" hissi tam burada.
4. **WhatsApp CTA'ya basın** — ön-doldurulmuş mesajın danışmana nasıl hazır bilgiyle düştüğünü gösterin.
5. **Zoho'da lead kartını açın** — profil, proje, bütçe, UTM alanlarının dolu geldiğini gösterin.
6. **Meta Events Manager** — Test Events ile olayların gerçek zamanlı aktığını gösterin.
7. Kapanış: "Bu sayfa güzel bir landing değil; reklamdan geleni 30 saniyede kaliteli lead'e çeviren bir satış sistemi."

---

## 15. Sonraki Adımlar / Notlar

- Gerçek görselleri `public/images/...` üzerine aynı adla koyun.
- Telefon/WhatsApp numarasını ve Pixel ID'yi `.env.local`'a girin.
- İsteğe bağlı: A/B testi (CTA metni), CAPI (sunucu tarafı Pixel) ile iOS dönüşüm kaybını azaltma.
```
