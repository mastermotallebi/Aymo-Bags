export type CategoryId =
  | 'all'
  | 'crossbody'
  | 'tote'
  | 'evening'
  | 'backpack'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه کیف‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام کیف‌های زنانه و دخترانه در فروشگاه نمونه آیمو بگ',
  },
  {
    id: 'crossbody',
    title: 'کیف دوشی و کراس‌بادی',
    shortTitle: 'دوشی',
    description: 'مدل‌های دوشی، سدل و باگت ترند مناسب استایل روزمره و کژوال',
  },
  {
    id: 'tote',
    title: 'توت‌بگ و کیف دستی',
    shortTitle: 'توت‌بگ',
    description: 'کیف‌های جادار روزمره، اداری، هوبو و شاپرهای شیک',
  },
  {
    id: 'evening',
    title: 'کیف مجلسی و کلاچ',
    shortTitle: 'مجلسی',
    description: 'کلاچ‌های زنجیردار و کیف‌های کویلت‌شده مناسب مهمانی و استایل شب',
  },
  {
    id: 'backpack',
    title: 'کوله‌پشتی و کژوال',
    shortTitle: 'کوله',
    description: 'کوله‌های مینیمال و سبک مناسب دانشگاه، سفر و استفاده روزانه',
  },
  {
    id: 'accessories',
    title: 'کیف پول و مینی‌بگ',
    shortTitle: 'کیف پول',
    description: 'کیف پول‌های ظریف، جاکارتی و اکسسوری‌های ست داخل کیف',
  },
];
