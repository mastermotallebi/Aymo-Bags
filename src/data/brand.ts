export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'aymo-bags',
  persianName: 'آیمو بگ',
  latinName: 'Aymo Bags',
  domainTitle: 'فروش آنلاین کیف‌های زنانه و دخترانه',
  slogan: 'کیفِ خاص، امضای استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی آیمو بگ برای معرفی و فروش آنلاین انواع کیف‌های زنانه و دخترانه؛ شامل کیف‌های دوشی، توت‌بگ، مجلسی و کژوال با طراحی ترند و کاربردی.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی درج‌شده نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/838743782_18136698730582096_3592721775313645192_n_3e3e0497.jpg`,
  palette: {
    primary: '#9A5F38',
    primaryHover: '#824E2C',
    primarySoft: 'rgba(154, 95, 56, 0.11)',
    secondary: '#47745B',
    background: '#FDFBF7',
    surface: '#FFFFFF',
    surfaceAlt: '#F5EDE2',
    text: '#3B2418',
    muted: '#725B4E',
    border: '#EAE0D3',
    dark: '#F3E9DC',
    darkElevated: '#FFFFFF',
  },
  searchKeywords: [
    'کیف دوشی',
    'توت‌بگ روزمره',
    'کیف مجلسی',
    'کوله‌پشتی چرمی',
    'کیف باگت',
    'کیف پول زنانه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
