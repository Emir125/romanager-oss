type Dict = Record<string, string>;

const en: Dict = {
  app_title: 'Flux – RSS',
  'home.searchPlaceholder': 'Search articles…',
  'home.searchAria': 'Open search',
  'offline.message': "You're offline",
  noResults: 'No results found',
  readOriginal: 'Read Original',
  'settings.language': 'Language',
  'settings.theme': 'Theme',
  'tabs.all': 'All',
  'tabs.local': 'Local',
  'tabs.global': 'Global',
  'actions.retry': 'Retry',
  'actions.refresh': 'Refresh',
  'actions.back': 'Back',
};

const tr: Dict = {
  app_title: 'Flux – RSS',
  'home.searchPlaceholder': 'Haberlerde ara…',
  'home.searchAria': 'Aramayı aç',
  'offline.message': 'Çevrimdışısınız',
  noResults: 'Sonuç bulunamadı',
  readOriginal: 'Orijinalini Oku',
  'settings.language': 'Dil',
  'settings.theme': 'Tema',
  'tabs.all': 'Tümü',
  'tabs.local': 'Yerel',
  'tabs.global': 'Küresel',
  'actions.retry': 'Yeniden Dene',
  'actions.refresh': 'Yenile',
  'actions.back': 'Geri',
};

const es: Dict = { ...en, 'home.searchPlaceholder': 'Buscar artículos…', 'offline.message': 'Sin conexión', 'tabs.all': 'Todo', 'tabs.local': 'Local', 'tabs.global': 'Global' };
const fr: Dict = { ...en, 'home.searchPlaceholder': 'Rechercher des articles…', 'offline.message': 'Hors ligne', 'tabs.all': 'Tous', 'tabs.local': 'Local', 'tabs.global': 'Global' };
const pt: Dict = { ...en, 'home.searchPlaceholder': 'Pesquisar artigos…', 'offline.message': 'Offline', 'tabs.all': 'Todos', 'tabs.local': 'Local', 'tabs.global': 'Global' };
const ru: Dict = { ...en, 'home.searchPlaceholder': 'Поиск статей…', 'offline.message': 'Нет сети', 'tabs.all': 'Все', 'tabs.local': 'Местные', 'tabs.global': 'Мировые' };
const zh: Dict = { ...en, 'home.searchPlaceholder': '搜索新闻…', 'offline.message': '离线', 'tabs.all': '全部', 'tabs.local': '本地', 'tabs.global': '全球' };
const ar: Dict = { ...en, 'home.searchPlaceholder': 'ابحث في المقالات…', 'offline.message': 'غير متصل', 'tabs.all': 'الكل', 'tabs.local': 'محلي', 'tabs.global': 'عالمي' };
const hi: Dict = { ...en, 'home.searchPlaceholder': 'लेख खोजें…', 'offline.message': 'ऑफ़लाइन', 'tabs.all': 'सभी', 'tabs.local': 'स्थानीय', 'tabs.global': 'वैश्विक' };

const maps: Record<string, Dict> = { en, tr, es, fr, pt, ru, zh, ar, hi };

export const languages = [
  { code: 'en', label: 'English' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'pt', label: 'Português' },
  { code: 'ru', label: 'Русский' },
  { code: 'zh', label: '中文' },
  { code: 'ar', label: 'العربية' },
  { code: 'hi', label: 'हिंदी' },
];

function getSystemLocale(): string {
  if (typeof navigator !== 'undefined'){
    const n = navigator.language || navigator.languages?.[0] || 'en';
    return (n.split('-')[0]) || 'en';
  }
  return 'en';
}

export const i18n = {
  locale: localStorage.getItem('flux.locale') || getSystemLocale(),
  setLocale(l: string){
    this.locale = maps[l] ? l : 'en';
    localStorage.setItem('flux.locale', this.locale);
    window.location.reload();
  },
};

export function t(key: string): string{
  const dict = maps[i18n.locale] || en;
  return dict[key] || en[key] || key;
}
