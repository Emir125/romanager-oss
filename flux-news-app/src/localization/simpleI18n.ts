/**
 * Simple internationalization solution
 * Replaces react-i18next to avoid TypeScript compatibility issues
 */

export type SupportedLanguage = 'tr' | 'en' | 'es' | 'fr' | 'pt' | 'ru' | 'zh' | 'ar' | 'hi';

interface Translations {
  [key: string]: string | Translations;
}

const translations: Record<SupportedLanguage, Translations> = {
  tr: {
    app: {
      title: "Flux – RSS",
      subtitle: "Küresel Akıllı Haber"
    },
    home: {
      searchPlaceholder: "Haber ara...",
      noResults: "Sonuç bulunamadı",
      loading: "Haberler yükleniyor...",
      offline: "Çevrimdışısınız",
      retry: "Tekrar Dene",
      tabs: {
        all: "Tümü",
        local: "Yerel",
        global: "Küresel"
      }
    },
    article: {
      readOriginal: "Orijinalini Oku",
      source: "Kaynak",
      published: "Yayınlandı",
      ago: "önce"
    },
    settings: {
      title: "Ayarlar",
      language: "Dil",
      theme: "Tema",
      themeOptions: {
        system: "Sistem",
        light: "Açık",
        dark: "Koyu"
      },
      sources: "Haber Kaynakları",
      addSource: "Kaynak Ekle",
      removeSource: "Kaynağı Kaldır"
    },
    errors: {
      networkError: "Ağ hatası. Lütfen bağlantınızı kontrol edin.",
      fetchError: "Haber makaleleri alınamadı.",
      parseError: "Haber verisi ayrıştırılamadı.",
      unknownError: "Bilinmeyen bir hata oluştu."
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  en: {
    app: {
      title: "Flux – RSS",
      subtitle: "Global Smart News"
    },
    home: {
      searchPlaceholder: "Search news...",
      noResults: "No results found",
      loading: "Loading news...",
      offline: "You're offline",
      retry: "Retry",
      tabs: {
        all: "All",
        local: "Local",
        global: "Global"
      }
    },
    article: {
      readOriginal: "Read Original",
      source: "Source",
      published: "Published",
      ago: "ago"
    },
    settings: {
      title: "Settings",
      language: "Language",
      theme: "Theme",
      themeOptions: {
        system: "System",
        light: "Light",
        dark: "Dark"
      },
      sources: "News Sources",
      addSource: "Add Source",
      removeSource: "Remove Source"
    },
    errors: {
      networkError: "Network error. Please check your connection.",
      fetchError: "Failed to fetch news articles.",
      parseError: "Failed to parse news data.",
      unknownError: "An unknown error occurred."
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  es: {
    app: {
      title: "Flux – RSS",
      subtitle: "Noticias Inteligentes Globales"
    },
    home: {
      searchPlaceholder: "Buscar noticias...",
      noResults: "No se encontraron resultados",
      loading: "Cargando noticias...",
      offline: "Estás desconectado",
      retry: "Reintentar",
      tabs: {
        all: "Todas",
        local: "Local",
        global: "Global"
      }
    },
    article: {
      readOriginal: "Leer Original",
      source: "Fuente",
      published: "Publicado",
      ago: "hace"
    },
    settings: {
      title: "Configuración",
      language: "Idioma",
      theme: "Tema",
      themeOptions: {
        system: "Sistema",
        light: "Claro",
        dark: "Oscuro"
      },
      sources: "Fuentes de Noticias",
      addSource: "Agregar Fuente",
      removeSource: "Eliminar Fuente"
    },
    errors: {
      networkError: "Error de red. Por favor verifica tu conexión.",
      fetchError: "Error al obtener artículos de noticias.",
      parseError: "Error al analizar datos de noticias.",
      unknownError: "Ocurrió un error desconocido."
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  fr: {
    app: {
      title: "Flux – RSS",
      subtitle: "Actualités Intelligentes Mondiales"
    },
    home: {
      searchPlaceholder: "Rechercher des actualités...",
      noResults: "Aucun résultat trouvé",
      loading: "Chargement des actualités...",
      offline: "Vous êtes hors ligne",
      retry: "Réessayer",
      tabs: {
        all: "Toutes",
        local: "Local",
        global: "Mondial"
      }
    },
    article: {
      readOriginal: "Lire l'Original",
      source: "Source",
      published: "Publié",
      ago: "il y a"
    },
    settings: {
      title: "Paramètres",
      language: "Langue",
      theme: "Thème",
      themeOptions: {
        system: "Système",
        light: "Clair",
        dark: "Sombre"
      },
      sources: "Sources d'Actualités",
      addSource: "Ajouter une Source",
      removeSource: "Supprimer la Source"
    },
    errors: {
      networkError: "Erreur réseau. Veuillez vérifier votre connexion.",
      fetchError: "Échec de récupération des articles d'actualités.",
      parseError: "Échec d'analyse des données d'actualités.",
      unknownError: "Une erreur inconnue s'est produite."
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  pt: {
    app: {
      title: "Flux – RSS",
      subtitle: "Notícias Inteligentes Globais"
    },
    home: {
      searchPlaceholder: "Pesquisar notícias...",
      noResults: "Nenhum resultado encontrado",
      loading: "Carregando notícias...",
      offline: "Você está offline",
      retry: "Tentar novamente",
      tabs: {
        all: "Todas",
        local: "Local",
        global: "Global"
      }
    },
    article: {
      readOriginal: "Ler Original",
      source: "Fonte",
      published: "Publicado",
      ago: "atrás"
    },
    settings: {
      title: "Configurações",
      language: "Idioma",
      theme: "Tema",
      themeOptions: {
        system: "Sistema",
        light: "Claro",
        dark: "Escuro"
      },
      sources: "Fontes de Notícias",
      addSource: "Adicionar Fonte",
      removeSource: "Remover Fonte"
    },
    errors: {
      networkError: "Erro de rede. Verifique sua conexão.",
      fetchError: "Falha ao buscar artigos de notícias.",
      parseError: "Falha ao analisar dados de notícias.",
      unknownError: "Ocorreu um erro desconhecido."
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  ru: {
    app: {
      title: "Flux – RSS",
      subtitle: "Глобальные Умные Новости"
    },
    home: {
      searchPlaceholder: "Поиск новостей...",
      noResults: "Результаты не найдены",
      loading: "Загрузка новостей...",
      offline: "Вы не в сети",
      retry: "Повторить",
      tabs: {
        all: "Все",
        local: "Местные",
        global: "Глобальные"
      }
    },
    article: {
      readOriginal: "Читать Оригинал",
      source: "Источник",
      published: "Опубликовано",
      ago: "назад"
    },
    settings: {
      title: "Настройки",
      language: "Язык",
      theme: "Тема",
      themeOptions: {
        system: "Системная",
        light: "Светлая",
        dark: "Тёмная"
      },
      sources: "Источники Новостей",
      addSource: "Добавить Источник",
      removeSource: "Удалить Источник"
    },
    errors: {
      networkError: "Ошибка сети. Проверьте подключение.",
      fetchError: "Не удалось загрузить новостные статьи.",
      parseError: "Не удалось обработать данные новостей.",
      unknownError: "Произошла неизвестная ошибка."
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  zh: {
    app: {
      title: "Flux – RSS",
      subtitle: "全球智能新闻"
    },
    home: {
      searchPlaceholder: "搜索新闻...",
      noResults: "未找到结果",
      loading: "正在加载新闻...",
      offline: "您已离线",
      retry: "重试",
      tabs: {
        all: "全部",
        local: "本地",
        global: "全球"
      }
    },
    article: {
      readOriginal: "阅读原文",
      source: "来源",
      published: "发布时间",
      ago: "前"
    },
    settings: {
      title: "设置",
      language: "语言",
      theme: "主题",
      themeOptions: {
        system: "系统",
        light: "浅色",
        dark: "深色"
      },
      sources: "新闻来源",
      addSource: "添加来源",
      removeSource: "移除来源"
    },
    errors: {
      networkError: "网络错误。请检查您的连接。",
      fetchError: "获取新闻文章失败。",
      parseError: "解析新闻数据失败。",
      unknownError: "发生未知错误。"
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  ar: {
    app: {
      title: "Flux – RSS",
      subtitle: "الأخبار الذكية العالمية"
    },
    home: {
      searchPlaceholder: "البحث في الأخبار...",
      noResults: "لم يتم العثور على نتائج",
      loading: "جاري تحميل الأخبار...",
      offline: "أنت غير متصل",
      retry: "إعادة المحاولة",
      tabs: {
        all: "الكل",
        local: "محلي",
        global: "عالمي"
      }
    },
    article: {
      readOriginal: "اقرأ الأصل",
      source: "المصدر",
      published: "نُشر",
      ago: "منذ"
    },
    settings: {
      title: "الإعدادات",
      language: "اللغة",
      theme: "المظهر",
      themeOptions: {
        system: "النظام",
        light: "فاتح",
        dark: "داكن"
      },
      sources: "مصادر الأخبار",
      addSource: "إضافة مصدر",
      removeSource: "إزالة المصدر"
    },
    errors: {
      networkError: "خطأ في الشبكة. يرجى التحقق من اتصالك.",
      fetchError: "فشل في جلب مقالات الأخبار.",
      parseError: "فشل في تحليل بيانات الأخبار.",
      unknownError: "حدث خطأ غير معروف."
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  },
  hi: {
    app: {
      title: "Flux – RSS",
      subtitle: "वैश्विक स्मार्ट समाचार"
    },
    home: {
      searchPlaceholder: "समाचार खोजें...",
      noResults: "कोई परिणाम नहीं मिला",
      loading: "समाचार लोड हो रहे हैं...",
      offline: "आप ऑफलाइन हैं",
      retry: "पुनः प्रयास करें",
      tabs: {
        all: "सभी",
        local: "स्थानीय",
        global: "वैश्विक"
      }
    },
    article: {
      readOriginal: "मूल पढ़ें",
      source: "स्रोत",
      published: "प्रकाशित",
      ago: "पहले"
    },
    settings: {
      title: "सेटिंग्स",
      language: "भाषा",
      theme: "थीम",
      themeOptions: {
        system: "सिस्टम",
        light: "हल्का",
        dark: "गहरा"
      },
      sources: "समाचार स्रोत",
      addSource: "स्रोत जोड़ें",
      removeSource: "स्रोत हटाएं"
    },
    errors: {
      networkError: "नेटवर्क त्रुटि। कृपया अपना कनेक्शन जांचें।",
      fetchError: "समाचार लेख प्राप्त करने में विफल।",
      parseError: "समाचार डेटा पार्स करने में विफल।",
      unknownError: "एक अज्ञात त्रुटि हुई।"
    },
    languages: {
      tr: "Türkçe",
      en: "English",
      es: "Español",
      fr: "Français",
      pt: "Português",
      ru: "Русский",
      zh: "中文",
      ar: "العربية",
      hi: "हिन्दी"
    }
  }
};

let currentLanguage: SupportedLanguage = 'en';

/**
 * Get current language
 */
export function getCurrentLanguage(): SupportedLanguage {
  return currentLanguage;
}

/**
 * Set current language
 */
export function setLanguage(language: SupportedLanguage): void {
  currentLanguage = language;
  localStorage.setItem('flux_locale', language);
}

/**
 * Initialize language from localStorage or browser
 */
export function initializeLanguage(): void {
  const saved = localStorage.getItem('flux_locale') as SupportedLanguage;
  if (saved && translations[saved]) {
    currentLanguage = saved;
  } else {
    const browserLang = navigator.language.split('-')[0] as SupportedLanguage;
    currentLanguage = translations[browserLang] ? browserLang : 'en';
  }
}

/**
 * Get translation for a key
 */
export function t(key: string): string {
  const keys = key.split('.');
  let value: any = translations[currentLanguage];
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      // Fallback to English
      value = translations.en;
      for (const fallbackKey of keys) {
        if (value && typeof value === 'object' && fallbackKey in value) {
          value = value[fallbackKey];
        } else {
          return key; // Return key if translation not found
        }
      }
      break;
    }
  }
  
  return typeof value === 'string' ? value : key;
}

/**
 * Hook for using translations in React components
 */
export function useTranslation() {
  return { t };
}

// Initialize language on module load
initializeLanguage();