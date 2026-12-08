import type { CategoryId } from './categories';

import bagCrossbodyEspressoImg from '../assets/images/bag_crossbody_espresso_1796740303396.jpg';
import bagToteSandImg from '../assets/images/bag_tote_sand_1796740302551.jpg';
import bagEveningClutchImg from '../assets/images/bag_evening_clutch_1796740304130.jpg';
import bagSaddleCreamImg from '../assets/images/bag_saddle_cream_1796740303827.jpg';
import bagBackpackMochaImg from '../assets/images/bag_backpack_mocha_1796740305432.jpg';
import bagBaguetteSvg from '../assets/images/bag_baguette_shoulder.svg';
import bagHoboSvg from '../assets/images/bag_hobo_slouchy.svg';
import bagQuiltedSvg from '../assets/images/bag_quilted_chain.svg';
import bagWalletSvg from '../assets/images/bag_cardholder_wallet.svg';
import bagShopperSvg from '../assets/images/bag_canvas_shopper.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'aymo-luna-crossbody',
    title: 'کیف دوشی زنانه آیمو مدل Luna قفل‌طلایی',
    englishModel: 'Aymo Luna Crossbody',
    brandName: 'Aymo Bags',
    categoryId: 'crossbody',
    categoryLabel: 'کیف دوشی و کراس‌بادی',
    image: bagCrossbodyEspressoImg,
    gallery: [bagCrossbodyEspressoImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کیف دوشی ساختارمند با بافت دانه‌درشت اسپرسو، قفل فلزی برس‌خورده طلایی و بند قابل تنظیم.',
    fullDescription:
      'مدل نمونه Luna ترکیبی از فرم کلاسیک و کاربرد روزمره است. بدنه خوش‌فرم، دسته کوتاه بالایی و بند دوشی قابل تنظیم اجازه می‌دهد این کیف را هم به‌صورت دستی در قرارهای رسمی و هم به‌صورت کراس‌بادی در استایل کژوال استفاده کنید.',
    variants: [
      {
        id: 'luna-espresso-med',
        label: 'قهوه‌ای اسپرسو · سایز متوسط',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A2F21',
        optionGroupLabel: 'سایز و ابعاد',
        optionValue: 'متوسط (۲۵×۱۸ سانتی‌متر)',
        price: 2480000,
        originalPrice: 2850000,
        stock: 9,
        image: bagCrossbodyEspressoImg,
      },
      {
        id: 'luna-caramel-med',
        label: 'کاراملی تیره · سایز متوسط',
        colorName: 'کاراملی تیره',
        colorHex: '#8C5835',
        optionGroupLabel: 'سایز و ابعاد',
        optionValue: 'متوسط (۲۵×۱۸ سانتی‌متر)',
        price: 2480000,
        originalPrice: 2850000,
        stock: 5,
        image: bagCrossbodyEspressoImg,
      },
      {
        id: 'luna-obsidian-mini',
        label: 'مشکی مات · سایز مینی',
        colorName: 'مشکی مات',
        colorHex: '#231915',
        optionGroupLabel: 'سایز و ابعاد',
        optionValue: 'مینی (۲۱×۱۵ سانتی‌متر)',
        price: 2190000,
        stock: 0,
        image: bagCrossbodyEspressoImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم صنعتی دانه‌درشت با روکش مقاوم در برابر خط‌وخش' },
      { label: 'جنس آستر', value: 'پارچه جیر نرم هم‌رنگ با دوخت تمیز' },
      { label: 'ابعاد تقریبی', value: '۲۵ × ۱۸ × ۹ سانتی‌متر (نسخه متوسط)' },
      { label: 'نوع بند و حمل', value: 'دسته کوتاه دستی + بند دوشی بلند قابل تنظیم و جداشدنی' },
      { label: 'قفل و یراق‌آلات', value: 'قفل فشاری فلزی با آبکاری طلایی مات' },
      { label: 'استایل مناسب', value: 'روزمره، نیمه‌رسمی، کافه و قرارهای شهری' },
    ],
    faqs: [
      {
        question: 'آیا گوشی بزرگ و کیف پول داخل این مدل جا می‌گیرد؟',
        answer:
          'در نسخه متوسط، فضای اصلی به‌راحتی گوشی موبایل، کیف پول متوسط، عینک و لوازم ضروری روزانه را در خود جای می‌دهد.',
      },
      {
        question: 'بند دوشی کیف قابلیت کوتاه و بلند شدن دارد؟',
        answer:
          'بله، بند دوشی دارای سگک رگلاژ چندحالته است تا متناسب با قد و استایل شما روی شانه یا به‌صورت کراس‌بادی تنظیم شود.',
      },
    ],
  },
  {
    id: 'aymo-milano-tote',
    title: 'توت‌بگ روزمره آیمو مدل Milano ساختارمند',
    englishModel: 'Aymo Milano Structured Tote',
    brandName: 'Aymo Bags',
    categoryId: 'tote',
    categoryLabel: 'توت‌بگ و کیف دستی',
    image: bagToteSandImg,
    gallery: [bagToteSandImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کیف توت‌بگ شیک و جادار به رنگ شنی لاته با زیپ کامل بالایی، مناسب محل کار و دانشگاه.',
    fullDescription:
      'مدل نمونه Milano با طراحی تمیز و خطوط کشیده، انتخابی کاربردی برای خانم‌هایی است که در طول روز به فضای منظم نیاز دارند. زیپ سراسری در بخش بالایی امنیت وسایل را حفظ می‌کند و رنگ خنثی شنی با اکثر پالت‌های مانتو و پالتو ست می‌شود.',
    variants: [
      {
        id: 'milano-sand-14',
        label: 'شنی لاته · مناسب تا ۱۴ اینچ',
        colorName: 'شنی لاته',
        colorHex: '#C7AF94',
        optionGroupLabel: 'ظرفیت و کاربری',
        optionValue: 'بزرگ (مناسب لپ‌تاپ ۱۴ اینچ)',
        price: 2950000,
        originalPrice: 3390000,
        stock: 11,
        image: bagToteSandImg,
      },
      {
        id: 'milano-mocha-14',
        label: 'شکلاتی تیره · مناسب تا ۱۴ اینچ',
        colorName: 'شکلاتی تیره',
        colorHex: '#593A28',
        optionGroupLabel: 'ظرفیت و کاربری',
        optionValue: 'بزرگ (مناسب لپ‌تاپ ۱۴ اینچ)',
        price: 2950000,
        stock: 6,
        image: bagToteSandImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم مصنوعی بافت‌پبل انعطاف‌پذیر و سبک' },
      { label: 'ابعاد تقریبی', value: '۳۸ × ۲۷ × ۱۳ سانتی‌متر' },
      { label: 'نحوه بسته شدن', value: 'زیپ فلزی کامل در بخش بالایی' },
      { label: 'محفظه داخلی', value: 'جیب زیپ‌دار میانی + دو جیب کوچک مخصوص گوشی و کلید' },
      { label: 'استایل مناسب', value: 'اداری، دانشگاهی، روزمره و جلسات کاری' },
    ],
    faqs: [
      {
        question: 'آیا فرم کیف در زمان خالی بودن هم ایستاده می‌ماند؟',
        answer:
          'کف کیف دارای لایه تقویت‌شده است تا روی میز به‌صورت مرتب بایستد و فرم خود را حفظ کند.',
      },
    ],
  },
  {
    id: 'aymo-velvet-clutch',
    title: 'کیف مجلسی زنجیردار آیمو مدل Velvet Noir',
    englishModel: 'Aymo Velvet Evening Clutch',
    brandName: 'Aymo Bags',
    categoryId: 'evening',
    categoryLabel: 'کیف مجلسی و کلاچ',
    image: bagEveningClutchImg,
    gallery: [bagEveningClutchImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 3,
    shortDescription:
      'کیف مجلسی و کلاچ زرشکی عمیق با سگک مینیمال طلایی و زنجیر ظریف جداشدنی برای استایل شب.',
    fullDescription:
      'Velvet Noir برای درخشش آرام و شیک در مهمانی‌ها، مراسم و قرارهای شبانه طراحی شده است. زنجیر فلزی ظریف به شما امکان می‌دهد کیف را روی شانه بیندازید یا با جدا کردن زنجیر از آن به‌عنوان کلاچ دستی استفاده کنید.',
    variants: [
      {
        id: 'velvet-burgundy',
        label: 'زرشکی عمیق · زنجیر طلایی',
        colorName: 'زرشکی عمیق',
        colorHex: '#5B1A22',
        optionGroupLabel: 'حالت زنجیر',
        optionValue: 'زنجیر ۱۲۰ سانتی‌متری جداشدنی',
        price: 2290000,
        originalPrice: 2650000,
        stock: 8,
        image: bagEveningClutchImg,
      },
      {
        id: 'velvet-espresso',
        label: 'قهوه‌ای شب · زنجیر طلایی',
        colorName: 'قهوه‌ای شب',
        colorHex: '#3A2318',
        optionGroupLabel: 'حالت زنجیر',
        optionValue: 'زنجیر ۱۲۰ سانتی‌متری جداشدنی',
        price: 2290000,
        stock: 4,
        image: bagEveningClutchImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم نرم مات با درخشش ملایم مجلسی' },
      { label: 'ابعاد تقریبی', value: '۲۲ × ۱۴ × ۶ سانتی‌متر' },
      { label: 'بند همراه', value: 'زنجیر فلزی ظریف قابل جداسازی (کلاچ و دوشی)' },
      { label: 'قفل', value: 'قفل مگنتی مخفی زیر سگک تزیینی طلایی' },
      { label: 'استایل مناسب', value: 'مجلسی، مهمانی، عروسی و استایل رسمی شب' },
    ],
    faqs: [
      {
        question: 'آیا زنجیر کیف به لباس‌های حریر و ظریف گیر می‌کند؟',
        answer:
          'حلقه‌های زنجیر از نوع تخت و صیقل‌خورده انتخاب شده‌اند تا روی پارچه‌های ظریف کشیدگی ایجاد نکنند.',
      },
    ],
  },
  {
    id: 'aymo-clair-saddle',
    title: 'کیف سدل دخترانه آیمو مدل Clair مینی سگک‌دار',
    englishModel: 'Aymo Clair Saddle Bag',
    brandName: 'Aymo Bags',
    categoryId: 'crossbody',
    categoryLabel: 'کیف دوشی و کراس‌بادی',
    image: bagSaddleCreamImg,
    gallery: [bagSaddleCreamImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کیف هلالی مینی‌بگ کرم وانیلی با سگک قوسی طلایی، سبک و بسیار ترند برای استایل دخترانه.',
    fullDescription:
      'مدل نمونه Clair با خطوط منحنی و رنگ کرم خنثی، یکی از محبوب‌ترین فرم‌ها برای استایل‌های کژوال دخترانه و جوان است. وزن بسیار سبک و بند باریک آن، همراهی راحت برای پیاده‌روی، کافه‌گردی و استایل‌های بهاری و پاییزی می‌سازد.',
    variants: [
      {
        id: 'clair-cream',
        label: 'کرم وانیلی · سایز استاندارد',
        colorName: 'کرم وانیلی',
        colorHex: '#DDD1C0',
        optionGroupLabel: 'نوع بند',
        optionValue: 'بند باریک قابل تنظیم',
        price: 1890000,
        originalPrice: 2150000,
        stock: 15,
        image: bagSaddleCreamImg,
      },
      {
        id: 'clair-latte',
        label: 'لاته روشن · سایز استاندارد',
        colorName: 'لاته روشن',
        colorHex: '#B69A7E',
        optionGroupLabel: 'نوع بند',
        optionValue: 'بند باریک قابل تنظیم',
        price: 1890000,
        stock: 7,
        image: bagSaddleCreamImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم صنعتی نرم با بافت ریز' },
      { label: 'ابعاد تقریبی', value: '۲۱ × ۱۶ × ۷ سانتی‌متر' },
      { label: 'وزن تقریبی', value: '۳۶۰ گرم' },
      { label: 'بخش‌بندی داخلی', value: 'یک محفظه اصلی + جیب کارتی دیواره پشت' },
      { label: 'استایل مناسب', value: 'دخترانه، کژوال، اسپرت‌شیک و روزمره' },
    ],
    faqs: [
      {
        question: 'چگونه رنگ کرم روشن را تمیز نگه داریم؟',
        answer:
          'کافی است هفته‌ای یک‌بار با دستمال میکروفایبر مرطوب بدون الکل سطح کیف را به‌آرامی پاک کنید.',
      },
    ],
  },
  {
    id: 'aymo-urban-backpack',
    title: 'کوله‌پشتی چرمی کژوال آیمو مدل Urban Chic',
    englishModel: 'Aymo Urban Chic Backpack',
    brandName: 'Aymo Bags',
    categoryId: 'backpack',
    categoryLabel: 'کوله‌پشتی و کژوال',
    image: bagBackpackMochaImg,
    gallery: [bagBackpackMochaImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کوله‌پشتی شیک زنانه به رنگ موکا گرم با زیپ‌های طلایی و جیب جلویی کاربردی.',
    fullDescription:
      'Urban Chic جایگزینی ظریف برای کوله‌های اسپرت معمولی است. با طراحی جمع‌وجور، بندهای نرم پشتی و دسته کوتاه بالایی، هم برای دانشگاه و رفت‌وآمد روزانه و هم برای سفرهای کوتاه شهری مناسب است.',
    variants: [
      {
        id: 'urban-mocha-std',
        label: 'موکا گرم · سایز روزمره',
        colorName: 'موکا گرم',
        colorHex: '#664331',
        optionGroupLabel: 'سایز کوله',
        optionValue: 'سایز روزمره (تبلت و دفتر A4)',
        price: 2790000,
        originalPrice: 3190000,
        stock: 10,
        image: bagBackpackMochaImg,
      },
      {
        id: 'urban-caramel-mini',
        label: 'کاراملی · سایز مینی',
        colorName: 'کاراملی',
        colorHex: '#9C6644',
        optionGroupLabel: 'سایز کوله',
        optionValue: 'سایز مینی کژوال',
        price: 2390000,
        stock: 6,
        image: bagBackpackMochaImg,
      },
    ],
    specs: [
      { label: 'جنس رویه (نمونه)', value: 'چرم صنعتی مقاوم با دوخت تقویت‌شده' },
      { label: 'ابعاد نسخه روزمره', value: '۳۲ × ۲۵ × ۱۲ سانتی‌متر' },
      { label: 'جیب‌ها', value: 'محفظه اصلی دوزیپه + جیب زیپ‌دار جلو + جیب مخفی پشت' },
      { label: 'یراق‌آلات', value: 'زیپ و سرزیپ‌های فلزی طلایی روان' },
    ],
    faqs: [
      {
        question: 'آیا دفتر کلاسوری یا تبلت ۱۱ اینچ داخل سایز روزمره جا می‌شود؟',
        answer:
          'بله، در سایز روزمره تبلت تا ۱۱ اینچ، کتاب و بطری کوچک آب به‌راحتی قرار می‌گیرند.',
      },
    ],
  },
  {
    id: 'aymo-solene-baguette',
    title: 'کیف باگت دوشی ترند آیمو مدل Solene بند زیربغلی',
    englishModel: 'Aymo Solene Baguette',
    brandName: 'Aymo Bags',
    categoryId: 'crossbody',
    categoryLabel: 'کیف دوشی و کراس‌بادی',
    image: bagBaguetteSvg,
    gallery: [bagBaguetteSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کیف باگت کشیده و خوش‌فرم با بند کوتاه شانه و سگک‌های طلایی، الهام‌گرفته از ترندهای مینیمال.',
    fullDescription:
      'مدل نمونه Solene با ارتفاع کم و عرض کشیده، دقیقاً زیر شانه قرار می‌گیرد و فرم استایل‌های خیابانی و مینیمال را کامل می‌کند. رنگ کاراملی گرم آن در کنار مانتوهای کرم، قهوه‌ای و جین جلوه‌ای خاص دارد.',
    variants: [
      {
        id: 'solene-caramel',
        label: 'کاراملی عسلی · بند شانه',
        colorName: 'کاراملی عسلی',
        colorHex: '#9A603B',
        optionGroupLabel: 'بند همراه',
        optionValue: 'بند شانه کوتاه + بند اضافه',
        price: 1680000,
        originalPrice: 1920000,
        stock: 12,
        image: bagBaguetteSvg,
      },
      {
        id: 'solene-espresso',
        label: 'قهوه‌ای تلخ · بند شانه',
        colorName: 'قهوه‌ای تلخ',
        colorHex: '#442A1B',
        optionGroupLabel: 'بند همراه',
        optionValue: 'بند شانه کوتاه',
        price: 1590000,
        stock: 5,
        image: bagBaguetteSvg,
      },
    ],
    specs: [
      { label: 'مدل و فرم', value: 'کیف باگت زیربغلی کشیده (Baguette)' },
      { label: 'ابعاد تقریبی', value: '۲۶ × ۱۳ × ۷ سانتی‌متر' },
      { label: 'بند', value: 'دارای سگک‌های فلزی طلایی در دو طرف' },
    ],
    faqs: [
      {
        question: 'آیا بند اضافه بلند برای حالت کراس‌بادی دارد؟',
        answer: 'در نسخه کاراملی عسلی یک بند بلند اضافه نیز داخل کیف قرار داده شده است.',
      },
    ],
  },
  {
    id: 'aymo-aura-hobo',
    title: 'کیف هوبو کژوال آیمو مدل Aura دسته بافت‌دار',
    englishModel: 'Aymo Aura Slouchy Hobo',
    brandName: 'Aymo Bags',
    categoryId: 'tote',
    categoryLabel: 'توت‌بگ و کیف دستی',
    image: bagHoboSvg,
    gallery: [bagHoboSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کیف هوبو نرم و منعطف با دسته بافت‌دار راحت، مناسب استایل‌های راحت و کژوال روزانه.',
    fullDescription:
      'مدل نمونه Aura با بدنه نرم و افت طبیعی، روی شانه به‌خوبی می‌نشیند و برای خرید، گردش و استفاده طولانی در طول روز وزن کمی روی شانه وارد می‌کند.',
    variants: [
      {
        id: 'aura-taupe-std',
        label: 'نسخه استاندارد · نسکافه‌ای تیره',
        colorName: 'نسکافه‌ای تیره',
        colorHex: '#8C7767',
        optionGroupLabel: 'سایز',
        optionValue: 'متوسط جادار (۳۲×۲۴ سانتی‌متر)',
        price: 1950000,
        originalPrice: 2250000,
        stock: 14,
        image: bagHoboSvg,
      },
    ],
    specs: [
      { label: 'فرم بدنه', value: 'هوبو نرم (Slouchy) با افت طبیعی' },
      { label: 'دسته', value: 'دسته پهن بافت‌دار برای توزیع بهتر وزن روی شانه' },
      { label: 'ابعاد تقریبی', value: '۳۲ × ۲۴ × ۱۰ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا دهانه کیف زیپ دارد؟',
        answer: 'بله، دهانه اصلی با زیپ مخفی هم‌رنگ بسته می‌شود.',
      },
    ],
  },
  {
    id: 'aymo-dahlia-quilted',
    title: 'کیف مجلسی کویلت‌شده آیمو مدل Dahlia زنجیر طلایی',
    englishModel: 'Aymo Dahlia Quilted Chain',
    brandName: 'Aymo Bags',
    categoryId: 'evening',
    categoryLabel: 'کیف مجلسی و کلاچ',
    image: bagQuiltedSvg,
    gallery: [bagQuiltedSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'کیف دوخت‌لوزی کلاسیک با زنجیر طلایی دولایه و قفل چرخشی، ماندگار برای مهمانی و استایل رسمی.',
    fullDescription:
      'Dahlia با دوخت لوزی منظم و بند زنجیری که هم کوتاه روی شانه و هم بلند به‌صورت دوشی قرار می‌گیرد، یکی از کاربردی‌ترین کیف‌های مجلسی کمد لباس شما خواهد بود.',
    variants: [
      {
        id: 'dahlia-dark-espresso',
        label: 'مشکی اسپرسو · زنجیر طلایی',
        colorName: 'مشکی اسپرسو',
        colorHex: '#2E1C13',
        optionGroupLabel: 'سایز',
        optionValue: 'متوسط (۲۳×۱۵ سانتی‌متر)',
        price: 2350000,
        stock: 9,
        image: bagQuiltedSvg,
      },
      {
        id: 'dahlia-champagne',
        label: 'شامپاینی بژ · زنجیر طلایی',
        colorName: 'شامپاینی بژ',
        colorHex: '#D8C3AE',
        optionGroupLabel: 'سایز',
        optionValue: 'متوسط (۲۳×۱۵ سانتی‌متر)',
        price: 2350000,
        stock: 4,
        image: bagQuiltedSvg,
      },
    ],
    specs: [
      { label: 'طرح رویه', value: 'دوخت لوزی برجسته (Quilted)' },
      { label: 'نوع بند', value: 'زنجیر فلزی دوحالته (دوبل شانه و بلند کراس‌بادی)' },
      { label: 'ابعاد تقریبی', value: '۲۳ × ۱۵ × ۷ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'aymo-bloom-wallet',
    title: 'کیف پول و جاکارتی پاکتی زنانه آیمو مدل Bloom',
    englishModel: 'Aymo Bloom Envelope Wallet',
    brandName: 'Aymo Bags',
    categoryId: 'accessories',
    categoryLabel: 'کیف پول و مینی‌بگ',
    image: bagWalletSvg,
    gallery: [bagWalletSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کیف پول پاکتی ظریف به رنگ کرم گلبهی با دکمه فلزی طلایی و جای ۶ کارت بانکی.',
    fullDescription:
      'مدل نمونه Bloom به‌گونه‌ای طراحی شده است که حتی داخل کیف‌های مینی‌بگ و باگت نیز بدون اشغال فضای زیاد به‌راحتی جا بگیرد.',
    variants: [
      {
        id: 'bloom-blush-std',
        label: 'کرم گلبهی · سایز جمع‌وجور',
        colorName: 'کرم گلبهی',
        colorHex: '#DFC7B4',
        optionGroupLabel: 'بخش‌بندی',
        optionValue: '۶ جای کارت + جای اسکناس و سکه',
        price: 890000,
        originalPrice: 1050000,
        stock: 22,
        image: bagWalletSvg,
      },
    ],
    specs: [
      { label: 'ابعاد', value: '۱۲ × ۹.۵ × ۲ سانتی‌متر' },
      { label: 'ظرفیت', value: '۶ اسلات کارت + محفظه اسکناس + جیب زیپ‌دار سکه' },
      { label: 'قفل', value: 'دکمه پرسی طلایی مات' },
    ],
    faqs: [],
  },
  {
    id: 'aymo-linen-shopper',
    title: 'شاپر بگ روزمره آیمو مدل Linen & Leather ترکیب کنواس و چرم',
    englishModel: 'Aymo Linen Shopper Tote',
    brandName: 'Aymo Bags',
    categoryId: 'tote',
    categoryLabel: 'توت‌بگ و کیف دستی',
    image: bagShopperSvg,
    gallery: [bagShopperSvg],
    hasVariants: true,
    shortDescription:
      'شاپر بگ جادار و سبک با ترکیب پارچه کنواس نخودی و تریم چرم قهوه‌ای، مناسب خرید و آخر هفته.',
    fullDescription:
      'اگر به دنبال یک کیف بسیار سبک و در عین حال شیک برای خریدهای روزانه، کتاب‌خانه یا سفرهای کوتاه هستید، شاپر کنواس و چرم آیمو با کف تقویت‌شده انتخابی خوش‌استایل است.',
    variants: [
      {
        id: 'shopper-ecru-cognac',
        label: 'نخودی و قهوه‌ای کنیاکی',
        colorName: 'نخودی و کنیاکی',
        colorHex: '#8C5835',
        optionGroupLabel: 'سایز',
        optionValue: 'بزرگ روزمره (۴۰×۳۲ سانتی‌متر)',
        price: 1490000,
        stock: 11,
        image: bagShopperSvg,
      },
      {
        id: 'shopper-ivory-espresso',
        label: 'صدفی و اسپرسو',
        colorName: 'صدفی و اسپرسو',
        colorHex: '#442A1B',
        optionGroupLabel: 'سایز',
        optionValue: 'بزرگ روزمره (۴۰×۳۲ سانتی‌متر)',
        price: 1490000,
        stock: 7,
        image: bagShopperSvg,
      },
    ],
    specs: [
      { label: 'متریال ترکیبی', value: 'پارچه کنواس ضخیم + دسته و کف چرم مصنوعی' },
      { label: 'ابعاد تقریبی', value: '۴۰ × ۳۲ × ۱۴ سانتی‌متر' },
      { label: 'وزن تقریبی', value: '۴۲۰ گرم' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
