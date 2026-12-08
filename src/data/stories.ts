import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'bag'
  | 'sparkles'
  | 'briefcase'
  | 'crown'
  | 'backpack'
  | 'heart'
  | 'wallet'
  | 'sun';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-luna',
    title: 'دوشی Luna',
    icon: 'bag',
    badge: 'جدید',
    slides: [
      {
        id: 'st-luna-1',
        headline: 'کیف دوشی Luna با قفل طلایی مات',
        caption: 'فرم ساختارمند اسپرسو با بند قابل تنظیم برای استایل روزمره و قرارهای شهری.',
        accentLabel: 'کالکشن جدید',
        targetProductId: 'aymo-luna-crossbody',
        gradientClass: 'from-[#FBF6EE] via-[#F4E8D8] to-[#EBD8C2]',
      },
      {
        id: 'st-luna-2',
        headline: 'انتخاب سایز متوسط و مینی در ۳ رنگ',
        caption: 'پیش از افزودن به سبد خرید می‌توانید رنگ، ابعاد و موجودی هر نسخه را در صفحه کالا ببینید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'aymo-luna-crossbody',
        gradientClass: 'from-[#FAF4EB] via-[#F2E5D4] to-[#E7D4BD]',
      },
    ],
  },
  {
    id: 'story-evening',
    title: 'مجلسی شب',
    icon: 'crown',
    badge: 'ترند',
    slides: [
      {
        id: 'st-eve-1',
        headline: 'کلاچ زنجیردار Velvet Noir',
        caption: 'رنگ زرشکی عمیق با زنجیر فلزی جداشدنی برای استایل‌های مجلسی و مهمانی.',
        accentLabel: 'استایل شب',
        targetProductId: 'aymo-velvet-clutch',
        gradientClass: 'from-[#FCF5F3] via-[#F5E4DF] to-[#ECD3CC]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'توت‌بگ اداری',
    icon: 'briefcase',
    slides: [
      {
        id: 'st-tote-1',
        headline: 'توت‌بگ Milano در رنگ شنی لاته',
        caption: 'جادار برای لپ‌تاپ ۱۴ اینچ، دفتر و لوازم روزانه با زیپ کامل بالایی.',
        accentLabel: 'روزمره و اداری',
        targetProductId: 'aymo-milano-tote',
        gradientClass: 'from-[#FBF7F1] via-[#F3E9DB] to-[#E8D8C3]',
      },
    ],
  },
  {
    id: 'story-saddle',
    title: 'سدل دخترانه',
    icon: 'sparkles',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-saddle-1',
        headline: 'کیف هلالی Clair کرم وانیلی',
        caption: 'طراحی ظریف و سبک با سگک قوسی طلایی برای استایل‌های کژوال دخترانه.',
        accentLabel: 'مدل ترند',
        targetProductId: 'aymo-clair-saddle',
        gradientClass: 'from-[#FCF8F2] via-[#F5ECDF] to-[#EBDEC9]',
      },
    ],
  },
  {
    id: 'story-backpack',
    title: 'کوله کژوال',
    icon: 'backpack',
    slides: [
      {
        id: 'st-pack-1',
        headline: 'کوله‌پشتی چرمی Urban Chic',
        caption: 'ظرافت یک کیف روزمره همراه با راحتی کوله برای دانشگاه و پیاده‌روی.',
        accentLabel: 'کژوال و شهری',
        targetProductId: 'aymo-urban-backpack',
        gradientClass: 'from-[#FAF4EC] via-[#F2E6D7] to-[#E6D5C0]',
      },
    ],
  },
  {
    id: 'story-baguette',
    title: 'کیف باگت',
    icon: 'heart',
    slides: [
      {
        id: 'st-baguette-1',
        headline: 'مدل باگت Solene زیربغلی',
        caption: 'برش کشیده و رنگ کاراملی عسلی برای تکمیل استایل‌های مینیمال.',
        accentLabel: 'استایل خیابانی',
        targetProductId: 'aymo-solene-baguette',
        gradientClass: 'from-[#FCF6EE] via-[#F5E9D8] to-[#EAD7BE]',
      },
    ],
  },
  {
    id: 'story-wallet',
    title: 'کیف پول ست',
    icon: 'wallet',
    slides: [
      {
        id: 'st-wallet-1',
        headline: 'کیف پول پاکتی Bloom',
        caption: 'جمع‌وجور با ۶ جای کارت و محفظه سکه، مناسب انواع مینی‌بگ‌ها.',
        accentLabel: 'اکسسوری داخل کیف',
        targetProductId: 'aymo-bloom-wallet',
        gradientClass: 'from-[#FCF6F3] via-[#F5E9E3] to-[#EAD8CF]',
      },
    ],
  },
  {
    id: 'story-shopper',
    title: 'شاپر آخر هفته',
    icon: 'sun',
    slides: [
      {
        id: 'st-shopper-1',
        headline: 'شاپر بگ Linen & Leather',
        caption: 'ترکیب سبک کنواس و دسته چرم برای خرید روزمره و سفرهای کوتاه.',
        accentLabel: 'سبک و جادار',
        targetProductId: 'aymo-linen-shopper',
        gradientClass: 'from-[#FAF6EE] via-[#F3EBDC] to-[#E8DBC6]',
      },
    ],
  },
];
