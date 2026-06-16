import type { OutcomeId } from "./projects";

/** Sonuç (skorlama) için her seçeneğin projelere verdiği puanlar. */
export type ScoreMap = Partial<Record<OutcomeId, number>>;

/** CRM ve Pixel'e gönderilecek anlamlı alan adı. */
export type CrmField =
  | "lifestyle"
  | "investmentGoal"
  | "criterion"
  | "timing"
  | "budget";

export interface Option {
  id: string;
  label: string;
  /** components/Icon.tsx içindeki ikon anahtarı. */
  icon: string;
  /** CRM'e yazılacak okunabilir değer. */
  value: string;
  scores: ScoreMap;
}

export interface Question {
  id: string;
  step: number;
  title: string;
  crmField: CrmField;
  options: Option[];
}

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    step: 1,
    title: "Kuzey Kıbrıs'taki ideal yaşamınız hangisine daha yakın?",
    crmField: "lifestyle",
    options: [
      {
        id: "sea",
        label: "Deniz manzarasına uyanmak",
        icon: "wave",
        value: "Deniz manzarası",
        scores: { "aurora-bay": 3, exquisite: 1 },
      },
      {
        id: "nature",
        label: "Doğayla iç içe sakin bir yaşam",
        icon: "leaf",
        value: "Doğa & sakinlik",
        scores: { "carob-hill": 3, greenville: 1 },
      },
      {
        id: "social",
        label: "Sosyal yaşam ve restoranlara yakın olmak",
        icon: "sparkle",
        value: "Sosyal yaşam",
        scores: { exquisite: 2, greenville: 1, "aurora-bay": 1 },
      },
      {
        id: "family",
        label: "Aile odaklı güvenli bir çevre",
        icon: "home",
        value: "Aile odaklı çevre",
        scores: { greenville: 3, "carob-hill": 1 },
      },
      {
        id: "prestige",
        label: "Prestijli ve özel bir yaşam",
        icon: "crown",
        value: "Prestijli yaşam",
        scores: { exquisite: 3 },
      },
    ],
  },
  {
    id: "q2",
    step: 2,
    title: "Bu yatırımın size en çok ne kazandırmasını istersiniz?",
    crmField: "investmentGoal",
    options: [
      {
        id: "rental",
        label: "Düzenli kira geliri",
        icon: "coins",
        value: "Kira geliri",
        scores: { "aurora-bay": 3, exquisite: 1 },
      },
      {
        id: "appreciation",
        label: "Uzun vadeli değer artışı",
        icon: "trend",
        value: "Değer artışı",
        scores: { "carob-hill": 2, "aurora-bay": 1, greenville: 1 },
      },
      {
        id: "holiday",
        label: "Kendi tatil evim",
        icon: "sun",
        value: "Tatil evi",
        scores: { "aurora-bay": 2, exquisite: 1 },
      },
      {
        id: "quality",
        label: "Daha yüksek yaşam kalitesi",
        icon: "diamond",
        value: "Yaşam kalitesi",
        scores: { greenville: 2, exquisite: 2 },
      },
      {
        id: "partnership",
        label: "İş ortaklığı fırsatları",
        icon: "handshake",
        value: "İş ortaklığı",
        scores: { "agent-partner": 5 },
      },
    ],
  },
  {
    id: "q3",
    step: 3,
    title: "Sizin için en önemli kriter hangisi?",
    crmField: "criterion",
    options: [
      {
        id: "location",
        label: "Lokasyon",
        icon: "pin",
        value: "Lokasyon",
        scores: { "aurora-bay": 1, greenville: 1, exquisite: 1 },
      },
      {
        id: "view",
        label: "Manzara",
        icon: "mountain",
        value: "Manzara",
        scores: { "aurora-bay": 2, "carob-hill": 1 },
      },
      {
        id: "yield",
        label: "Getiri potansiyeli",
        icon: "trend",
        value: "Getiri potansiyeli",
        scores: { "aurora-bay": 2, "carob-hill": 1 },
      },
      {
        id: "quality",
        label: "Proje kalitesi",
        icon: "diamond",
        value: "Proje kalitesi",
        scores: { exquisite: 2, greenville: 1 },
      },
      {
        id: "ease",
        label: "Kullanım kolaylığı",
        icon: "key",
        value: "Kullanım kolaylığı",
        scores: { greenville: 2, "carob-hill": 1 },
      },
    ],
  },
  {
    id: "q4",
    step: 4,
    title: "Yatırım planınız hangi aşamada?",
    crmField: "timing",
    options: [
      {
        id: "ready",
        label: "Satın almaya hazırım",
        icon: "bolt",
        value: "Satın almaya hazır",
        scores: {},
      },
      {
        id: "months",
        label: "Önümüzdeki birkaç ay içinde",
        icon: "calendar",
        value: "Birkaç ay içinde",
        scores: {},
      },
      {
        id: "researching",
        label: "Aktif olarak araştırıyorum",
        icon: "search",
        value: "Aktif araştırma",
        scores: {},
      },
      {
        id: "browsing",
        label: "Sadece seçenekleri inceliyorum",
        icon: "eye",
        value: "Seçenekleri inceliyor",
        scores: {},
      },
    ],
  },
  {
    id: "q5",
    step: 5,
    title: "Bütçe aralığınız hangisine daha yakın?",
    crmField: "budget",
    options: [
      {
        id: "u100",
        label: "£100K altı",
        icon: "tag",
        value: "£100K altı",
        scores: { "carob-hill": 3, greenville: 1 },
      },
      {
        id: "100-180",
        label: "£100K – £180K",
        icon: "tag",
        value: "£100K – £180K",
        scores: { "carob-hill": 2, greenville: 2, "aurora-bay": 1 },
      },
      {
        id: "180-300",
        label: "£180K – £300K",
        icon: "tag",
        value: "£180K – £300K",
        scores: { "aurora-bay": 2, greenville: 1 },
      },
      {
        id: "300-500",
        label: "£300K – £500K",
        icon: "tag",
        value: "£300K – £500K",
        scores: { exquisite: 2, "aurora-bay": 1 },
      },
      {
        id: "500plus",
        label: "£500K+",
        icon: "tag",
        value: "£500K+",
        scores: { exquisite: 3 },
      },
    ],
  },
];

export const TOTAL_STEPS = QUESTIONS.length;

/** answers: questionId -> optionId */
export type Answers = Record<string, string>;

/** Bir cevabın seçili Option nesnesini döndürür. */
export function getOption(questionId: string, optionId: string): Option | undefined {
  return QUESTIONS.find((q) => q.id === questionId)?.options.find(
    (o) => o.id === optionId
  );
}
