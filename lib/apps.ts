import type { Lang } from "./i18n";

type Localized = Record<Lang, string>;
type PortalApp = {
  slug: string;
  name: Localized;
  mark: string;
  category: Localized;
  summary: Localized;
  shots?: { product: string; demo?: boolean };
  iosShots?: readonly { file: string; alt: Localized }[];
  store?: string;
};

export const APPS: readonly PortalApp[] = [
  {
    slug: "safi", name: { en: "Safi", ar: "صافي: قسّم وسدّد" }, mark: "ص",
    category: { en: "Shared expenses", ar: "المصاريف المشتركة" },
    summary: { en: "Split shared expenses and see what each person owes.", ar: "قسّم المصاريف المشتركة واعرف ما على كل شخص سداده." },
  },
  {
    slug: "lasttable-business", name: { en: "LastTable Business", ar: "لاست تيبل للأعمال" }, mark: "LB",
    category: { en: "Restaurant operations", ar: "إدارة المطاعم" },
    summary: { en: "A restaurant workspace for reservations, table availability and managing offers.", ar: "مساحة عمل للمطاعم لإدارة الحجوزات والطاولات المتاحة والعروض." },
  },
  {
    slug: "lasttable", name: { en: "LastTable - Last Minute Deal", ar: "لاست تيبل – عروض اللحظة الأخيرة" }, mark: "LT",
    category: { en: "Dining", ar: "المطاعم" },
    summary: { en: "Find restaurant tables, browse last-minute offers and book a time to dine.", ar: "اعثر على طاولات المطاعم وتصفّح عروض اللحظة الأخيرة واحجز موعدك." },
    store: "https://apps.apple.com/ie/app/lasttable-last-minute-deal/id6823070818",
    // Public iPhone screenshots from the App Store listing above. Not the web demo.
    iosShots: [
      { file: "free-now", alt: { en: "LastTable iPhone app showing restaurant tables available now.", ar: "تطبيق لاست تيبل على آيفون يعرض الطاولات المتاحة الآن." } },
      { file: "flash-tables", alt: { en: "LastTable iPhone app showing time-limited restaurant offers.", ar: "تطبيق لاست تيبل على آيفون يعرض عروض المطاعم محدودة الوقت." } },
      { file: "live-map", alt: { en: "LastTable iPhone app showing restaurant availability on a map.", ar: "تطبيق لاست تيبل على آيفون يعرض الطاولات المتاحة على الخريطة." } },
    ],
  },
  {
    slug: "kafo-ai", name: { en: "KAFO AI", ar: "كافو AI" }, mark: "K",
    category: { en: "AI", ar: "الذكاء الاصطناعي" },
    summary: { en: "The KAFO AI app entry in our portfolio.", ar: "تطبيق كافو AI ضمن مجموعة تطبيقاتنا." },
  },
  {
    slug: "circul", name: { en: "Circul", ar: "سركل – جمعيات الادخار" }, mark: "C",
    category: { en: "Savings circles", ar: "جمعيات الادخار" },
    summary: { en: "A savings-circle experience for following contributions and payout turns.", ar: "تجربة لجمعيات الادخار تتيح متابعة المساهمات وأدوار الاستلام." },
    shots: { product: "circul", demo: true },
  },
  {
    slug: "i-sobhanalah", name: { en: "I-SobhanAlah", ar: "I-SobhanAlah" }, mark: "س",
    category: { en: "Remembrance", ar: "الذِّكر" },
    summary: { en: "An app entry centred on tasbih and remembrance.", ar: "تطبيق مخصص للتسبيح والذِّكر." },
  },
  {
    slug: "omnirisk", name: { en: "OmniRisk", ar: "أومني ريسك" }, mark: "OR",
    category: { en: "Risk intelligence", ar: "ذكاء المخاطر" },
    summary: { en: "Explore digital-asset risk scores and the signals behind them.", ar: "استكشف درجات مخاطر الأصول الرقمية والإشارات التي تستند إليها." },
    shots: { product: "omnirisk" },
  },
  {
    slug: "ai-wealth", name: { en: "AI Wealth", ar: "إيه آي ويلث" }, mark: "AW",
    category: { en: "Personal finance", ar: "المالية الشخصية" },
    summary: { en: "A personal finance experience for exploring holdings and illustrative allocation plans.", ar: "تجربة للمالية الشخصية لاستكشاف الأصول وخطط التوزيع التوضيحية." },
    shots: { product: "ai-wealth", demo: true },
  },
];

export const APP_PORTAL = {
  nav: { en: "Apps", ar: "التطبيقات" },
  title: { en: "App portfolio", ar: "مجموعة التطبيقات" },
  intro: {
    en: "Explore our app portfolio, from dining and shared expenses to personal finance and digital-asset risk.",
    ar: "تعرّف على تطبيقاتنا، من المطاعم والمصاريف المشتركة إلى المالية الشخصية ومخاطر الأصول الرقمية.",
  },
};
