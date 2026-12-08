import type { CategoryId } from './categories';

import heroAymoImg from '../assets/images/hero_aymo_bags_1796740302565.jpg';
import bagCrossbodyEspressoImg from '../assets/images/bag_crossbody_espresso_1796740303396.jpg';
import bagToteSandImg from '../assets/images/bag_tote_sand_1796740302551.jpg';
import bagEveningClutchImg from '../assets/images/bag_evening_clutch_1796740304130.jpg';
import bagSaddleCreamImg from '../assets/images/bag_saddle_cream_1796740303827.jpg';
import bagBackpackMochaImg from '../assets/images/bag_backpack_mocha_1796740305432.jpg';
import bagWalletSvg from '../assets/images/bag_cardholder_wallet.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-aymo-collection',
    eyebrow: 'کالکشن منتخب آیمو بگ',
    title: 'کیف‌های خاص برای تکمیل استایل تو',
    subtitle:
      'مدل‌های دوشی، توت‌بگ و مجلسی با رنگ‌های گرم و جزئیات طلایی — کیفِ خاص، امضای استایل تو',
    ctaLabel: 'مشاهده مدل Luna',
    targetProductId: 'aymo-luna-crossbody',
    image: heroAymoImg,
    gradientBg: 'from-[#FAF4EC] via-[#F4E9DA] to-[#EADACA]',
  },
  {
    id: 'slide-aymo-evening',
    eyebrow: 'مجلسی و استایل شب',
    title: 'درخشش ظریف با کلاچ‌های زنجیردار',
    subtitle:
      'مدل Velvet Noir در رنگ زرشکی عمیق و قهوه‌ای شب با زنجیر جداشدنی برای مهمانی‌ها',
    ctaLabel: 'مشاهده کیف مجلسی',
    targetProductId: 'aymo-velvet-clutch',
    image: bagEveningClutchImg,
    gradientBg: 'from-[#FBF5F2] via-[#F4E6E1] to-[#EBD8D2]',
  },
  {
    id: 'slide-aymo-daily',
    eyebrow: 'کاربردی و روزمره',
    title: 'توت‌بگ‌ها و کوله‌های سبک و جادار',
    subtitle:
      'طراحی ساختارمند و منظم برای محل کار، دانشگاه و روزهای پرمشغله با رنگ‌های خنثی و گرم',
    ctaLabel: 'مشاهده کیف‌های روزمره',
    targetCategory: 'tote',
    image: bagToteSandImg,
    gradientBg: 'from-[#FAF6F0] via-[#F3EADC] to-[#E8DBC9]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-crossbody',
    tag: 'ترند و کژوال',
    title: 'دوشی و سدل مینی',
    subtitle: 'سبک و راحت برای هر روز',
    categoryId: 'crossbody',
    image: bagSaddleCreamImg,
    surfaceGradient: 'from-[#FAF3E8] via-[#F4E7D7] to-[#ECDAC4]',
  },
  {
    id: 'quad-tote',
    tag: 'جادار و منظم',
    title: 'توت‌بگ و کیف دستی',
    subtitle: 'مناسب محل کار و دانشگاه',
    categoryId: 'tote',
    image: bagToteSandImg,
    surfaceGradient: 'from-[#F9F4EC] via-[#F2E9DB] to-[#E8DAC6]',
  },
  {
    id: 'quad-evening',
    tag: 'استایل مهمانی',
    title: 'مجلسی و کلاچ شب',
    subtitle: 'جزئیات طلایی و فرم ظریف',
    categoryId: 'evening',
    image: bagEveningClutchImg,
    surfaceGradient: 'from-[#FAF1EE] via-[#F3E3DE] to-[#EAD3CD]',
  },
  {
    id: 'quad-backpack',
    tag: 'همراه همیشگی',
    title: 'کوله چرمی و کیف پول',
    subtitle: 'ست‌های هماهنگ روزانه',
    categoryId: 'backpack',
    image: bagBackpackMochaImg,
    surfaceGradient: 'from-[#F8F2EA] via-[#EFE5D7] to-[#E4D5C1]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-crossbody', name: 'Crossbody', subtitle: 'کیف‌های دوشی و کراس‌بادی' },
  { id: 'st-tote', name: 'Structured Tote', subtitle: 'توت‌بگ‌های خوش‌فرم روزمره' },
  { id: 'st-evening', name: 'Evening Clutch', subtitle: 'کلاچ و زنجیردار مجلسی' },
  { id: 'st-saddle', name: 'Mini Saddle', subtitle: 'مدل‌های هلالی دخترانه' },
  { id: 'st-baguette', name: 'Baguette Bag', subtitle: 'باگت‌های ترند زیربغلی' },
  { id: 'st-backpack', name: 'Urban Backpack', subtitle: 'کوله‌پشتی‌های مینیمال' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-casual', name: 'Daily Casual', subtitle: 'هماهنگ با استایل کژوال' },
  { id: 'st-hardware', name: 'Gold Hardware', subtitle: 'یراق‌آلات ظریف طلایی' },
  { id: 'st-hobo', name: 'Slouchy Hobo', subtitle: 'کیف‌های نرم و راحت' },
  { id: 'st-wallet', name: 'Card Wallet', subtitle: 'کیف پول و جاکارتی ست' },
  { id: 'st-shopper', name: 'Canvas Shopper', subtitle: 'شاپرهای سبک آخر هفته' },
  { id: 'st-chic', name: 'Minimal Chic', subtitle: 'رنگ‌های خنثی و گرم' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-crossbody',
    title: 'کیف‌های دوشی و کراس‌بادی ترند',
    subtitle: 'از مدل‌های کلاسیک قفل‌دار تا سدل و باگت دخترانه',
    categoryId: 'crossbody',
    image: bagCrossbodyEspressoImg,
  },
  {
    id: 'spot-accessories',
    title: 'کیف پول و اکسسوری‌های ست',
    subtitle: 'مدل‌های پاکتی و جمع‌وجور هماهنگ با داخل کیف شما',
    categoryId: 'accessories',
    image: bagWalletSvg,
  },
];
