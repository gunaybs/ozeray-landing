import type { OutcomeId } from "./projects";

/**
 * Yatırımcı profili — sonuç ekranının başlığı.
 * Skorlama hangi projeyi/sonucu seçtiyse, ona ve yatırım hedefine göre
 * kullanıcıya "kişiselleştirilmiş" bir kimlik sunulur.
 */
export interface Profile {
  id: string;
  name: string;
  /** Profil altı kısa, güven veren tanım. */
  blurb: string;
}

export const PROFILES: Record<string, Profile> = {
  "sea-investor": {
    id: "sea-investor",
    name: "Deniz Yaşamı Yatırımcısı",
    blurb:
      "Önceliğiniz manzara ve sahil yaşamı. Hem keyif hem değer arıyorsunuz.",
  },
  "rental-investor": {
    id: "rental-investor",
    name: "Kira Getirisi Odaklı Yatırımcı",
    blurb:
      "Yatırımınızın düzenli ve sürdürülebilir gelir üretmesini önemsiyorsunuz.",
  },
  "nature-value-investor": {
    id: "nature-value-investor",
    name: "Doğa ve Değer Artışı Yatırımcısı",
    blurb:
      "Sakin bir yaşam ve uzun vadede büyüyen bir değer sizin için ideal denge.",
  },
  "family-buyer": {
    id: "family-buyer",
    name: "Aile Yaşamı Odaklı Alıcı",
    blurb:
      "Güvenli, yerleşik ve uzun dönem kullanıma uygun bir yuva önceliğiniz.",
  },
  "premium-buyer": {
    id: "premium-buyer",
    name: "Premium Yaşam Arayan Alıcı",
    blurb:
      "Prestij, özel yaşam ve yüksek standart sizin için pazarlık konusu değil.",
  },
  "agent-partner": {
    id: "agent-partner",
    name: "Agent / Partner Adayı",
    blurb:
      "Özeray projelerini portföyünüze katmak ve iş ortaklığı kurmak istiyorsunuz.",
  },
};

/**
 * Sonuç (outcome) + yatırım hedefine göre profil seçer.
 * Aurora Bay iki profile ayrışır: kira odaklıysa "rental", değilse "sea".
 */
export function resolveProfile(
  outcome: OutcomeId,
  investmentGoalOptionId: string | undefined
): Profile {
  switch (outcome) {
    case "agent-partner":
      return PROFILES["agent-partner"];
    case "exquisite":
      return PROFILES["premium-buyer"];
    case "carob-hill":
      return PROFILES["nature-value-investor"];
    case "greenville":
      return PROFILES["family-buyer"];
    case "aurora-bay":
      return investmentGoalOptionId === "rental"
        ? PROFILES["rental-investor"]
        : PROFILES["sea-investor"];
    default:
      return PROFILES["sea-investor"];
  }
}
