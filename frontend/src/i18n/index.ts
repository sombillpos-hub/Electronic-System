export type Locale = 'en' | 'so';

const DICTIONARY: Record<Locale, Record<string, string>> = {
  en: {
    'app.signOut': 'Sign Out',
    'app.connected': 'Connected to Supabase',
    'app.preview': 'Architecture Preview — Configure .env.local for Supabase',
    'dashboard.manager': 'Manager Dashboard',
    'dashboard.cashier': 'Cashier Dashboard',
    'dashboard.sales': 'Sales Person Dashboard',
    'pos.holdCart': 'Hold Cart',
    'pos.checkout': 'Checkout',
    'common.search': 'Search...',
    'common.exportPdf': 'Export PDF',
    'common.exportExcel': 'Export Excel',
  },
  so: {
    'app.signOut': 'Ka Bax',
    'app.connected': 'Ku xiran Supabase',
    'app.preview': 'Heerka Dhismaha — Ku xir .env.local Supabase',
    'dashboard.manager': 'Maamulka Guud (Manager)',
    'dashboard.cashier': 'Khashnajiga (Cashier)',
    'dashboard.sales': 'Iibiyaha (Sales Person)',
    'pos.holdCart': 'Haki Cart-ka',
    'pos.checkout': 'Dhameystir Iibka',
    'common.search': 'Raadi...',
    'common.exportPdf': 'Soo saar PDF',
    'common.exportExcel': 'Soo saar Excel',
  },
};

export function translate(locale: Locale, key: string): string {
  return DICTIONARY[locale][key] ?? DICTIONARY.en[key] ?? key;
}
