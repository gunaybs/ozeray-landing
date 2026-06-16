/**
 * Ortam değişkenleriyle yönetilen ayarlar.
 * .env.local içine gerçek değerleri girin (bkz. .env.example).
 */

export const SITE = {
  brand: "Özeray Development",
  product: "Yatırım Rehberi",
  website: "https://ozeraydevelopments.com/",
};

/** Uluslararası format, yalnızca rakam (wa.me bunu ister). */
export const WHATSAPP_PHONE =
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE ?? "905488000000";

export const PHONE_DISPLAY =
  process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+90 548 800 00 00";

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@ozeraydevelopments.com";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

/** Agent / Partner sonucu (proje değil, program). */
export const AGENT_OUTCOME = {
  name: "Özeray Agent Partner Programı",
  tagline: "Portföyünüze Kuzey Kıbrıs'ın en güçlü projelerini ekleyin.",
  description:
    "Cevaplarınız sizi bir yatırımcıdan çok bir iş ortağı olarak konumlandırıyor. Özeray Agent Partner Programı; yurt dışı satış ortakları ve broker'lar için rekabetçi komisyon, pazarlama desteği ve hazır satış materyalleri sunar.",
  image: "/images/projects/exquisite.jpg",
  reasons: [
    "Tüm aktif projeler için güncel fiyat listeleri ve stok erişimi.",
    "Yüksek komisyon yapısı ve şeffaf ödeme koşulları.",
    "Hazır pazarlama materyalleri, render'lar ve broşürler.",
    "Yurt dışı satış için özel destek ve eğitim.",
  ],
  href: "https://ozeraydevelopments.com/",
};
