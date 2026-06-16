/**
 * Özeray Development proje kataloğu.
 * Veriler ozeraydevelopments.com üzerindeki güncel proje sayfalarından alınmıştır.
 * Görseller public/images/projects altında yer alır; gerçek render'larla
 * birebir değiştirilmek üzere aynı isimle bırakılmıştır.
 */

export type ProjectId = "aurora-bay" | "carob-hill" | "greenville" | "exquisite";
export type OutcomeId = ProjectId | "agent-partner";

export interface Project {
  id: ProjectId;
  name: string;
  location: string;
  /** Kısa, premium tanıtım cümlesi (sonuç ekranı). */
  tagline: string;
  /** Sonuç ekranındaki uzun açıklama. */
  description: string;
  /** Kart üzerindeki kısa özellikler. */
  features: string[];
  /** Etiketler: yaşam tarzı + yatırım hedefi. */
  lifestyleTag: string;
  investmentTag: string;
  /** "Neden bu proje?" maddeleri. */
  reasons: string[];
  image: string;
  href: string;
}

export const PROJECTS: Record<ProjectId, Project> = {
  "aurora-bay": {
    id: "aurora-bay",
    name: "Aurora Bay",
    location: "Tatlısu",
    tagline: "Denize 3 dakika, infinity havuzlu sahil yaşamı.",
    description:
      "Tatlısu sahilinde, denize yalnızca 3 dakika yürüme mesafesinde 12 dönümlük bir yaşam projesi. Infinity havuzlu daireler, loft'lar ve bahçe villalarıyla hem güçlü kira getirisi hem de ayrıcalıklı bir tatil yaşamı sunar.",
    features: [
      "Infinity havuzlu daire & villalar",
      "Denize 3 dk yürüme mesafesi",
      "Dağ ve deniz manzarası",
      "Ortak havuz, bar, sauna, fitness",
    ],
    lifestyleTag: "Deniz & Sahil Yaşamı",
    investmentTag: "Kira Getirisi & Tatil Evi",
    reasons: [
      "Sahile yürüme mesafesi, kısa dönem kiralama ve tatil talebini güçlü tutuyor.",
      "Infinity havuz ve manzara, kira değerini ve doluluk oranını yükseltiyor.",
      "Daire, loft ve villa seçenekleri farklı bütçelere esneklik sağlıyor.",
      "Bölgenin turizm potansiyeli orta-uzun vadede değer artışını destekliyor.",
    ],
    image: "/images/projects/aurora-bay.jpg",
    href: "https://ozeraydevelopments.com/projeler/aurora-bay/",
  },
  "carob-hill": {
    id: "carob-hill",
    name: "Carob Hill",
    location: "Tatlısu",
    tagline: "Doğayla iç içe, sakin ve değer kazanan bir yatırım.",
    description:
      "Tatlısu'nun yeşil sırtlarında 8 dönümlük, doğayla iç içe bir yaşam projesi. 1+1 daireler, loft'lar ve ikiz villalardan oluşur; havuz ve fitness olanaklarıyla sakin yaşamı uzun vadeli değer artışıyla buluşturur.",
    features: [
      "1+1 daire, loft & ikiz villalar",
      "Doğa ve tepe manzarası",
      "Yüzme havuzu & fitness",
      "Sakin, az yoğun yaşam çevresi",
    ],
    lifestyleTag: "Doğa & Sakin Yaşam",
    investmentTag: "Uzun Vadeli Değer Artışı",
    reasons: [
      "Gelişmekte olan bölge, uzun vadeli değer artışı için elverişli bir giriş noktası.",
      "Doğayla iç içe, düşük yoğunluklu yaşam premium bir niş talep yaratıyor.",
      "1+1'den ikiz villaya uzanan seçenekler giriş bütçesini erişilebilir kılıyor.",
      "Sakinlik arayan uzun dönem kiracı profili istikrarlı doluluk sağlıyor.",
    ],
    image: "/images/projects/carob-hill.jpg",
    href: "https://ozeraydevelopments.com/projeler/carob-hill/",
  },
  greenville: {
    id: "greenville",
    name: "Greenville",
    location: "Lapta",
    tagline: "Dağ ile deniz arasında, aileye göre prestijli yaşam.",
    description:
      "Lapta'da, dağ ile deniz arasında konumlanan 7 dönümlük prestijli bir konut projesi. 2+1 bahçeli daireler ve penthouse'larıyla aileye uygun, güvenli ve uzun dönem kullanıma yönelik bir yerleşim sunar.",
    features: [
      "2+1 bahçeli daire & penthouse'lar",
      "Dağ ile deniz arası konum",
      "Aileye uygun, güvenli yerleşim",
      "Lapta'nın sosyal dokusuna yakın",
    ],
    lifestyleTag: "Aile & Güvenli Yerleşim",
    investmentTag: "Uzun Dönem Kullanım & Değer",
    reasons: [
      "Aileye uygun plan tipleri uzun dönem oturum ve istikrarlı kiracı sağlıyor.",
      "Lapta'nın yerleşik altyapısı günlük yaşam konforunu yükseltiyor.",
      "Bahçeli daire ve penthouse seçenekleri kullanım esnekliği sunuyor.",
      "Yerleşim odaklı talep, değeri dalgalanmalara karşı koruyor.",
    ],
    image: "/images/projects/greenville.jpg",
    href: "https://ozeraydevelopments.com/projeler/greenville/",
  },
  exquisite: {
    id: "exquisite",
    name: "Exquisite",
    location: "Lapta",
    tagline: "Şehrin kalbinde, prestijli ve özel villa yaşamı.",
    description:
      "Lapta'da 9 dönümlük, ayrıcalıklı bir villa topluluğu. 4+2 müstakil villalar ve 2+1 ikiz villalarla şehrin kalbinde prestijli, özel ve yüksek standartlı bir yaşam sunar.",
    features: [
      "4+2 müstakil & 2+1 ikiz villalar",
      "Şehrin kalbinde ayrıcalıklı konum",
      "Yüksek standartlı, özel yaşam",
      "Prestijli mimari ve sosyal çevre",
    ],
    lifestyleTag: "Lüks & Prestij",
    investmentTag: "Premium Yatırım",
    reasons: [
      "Müstakil villa segmenti, premium alıcı talebiyle güçlü bir prestij değeri taşıyor.",
      "Yüksek standart ve özel yaşam, sınırlı arzla birlikte fiyat istikrarı sağlıyor.",
      "Şehir merkezine yakınlık, hem yaşam hem yatırım açısından avantaj sunuyor.",
      "Lüks segment, uzun vadede en güçlü değer korumasını gösteren niştir.",
    ],
    image: "/images/projects/exquisite.jpg",
    href: "https://ozeraydevelopments.com/projeler/exquisite/",
  },
};

export const PROJECT_LIST: Project[] = Object.values(PROJECTS);
