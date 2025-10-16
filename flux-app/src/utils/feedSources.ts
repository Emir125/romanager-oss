import { FeedSource } from '../models/Article';

/**
 * RSS feed sources organized by locale
 * Each locale has local and global news sources
 */
export const FEED_SOURCES: Record<string, { local: FeedSource[], global: FeedSource[] }> = {
  // Turkish
  tr: {
    local: [
      { name: 'NTV', url: 'https://www.ntv.com.tr/gundem.rss', category: 'news', locale: 'tr' },
      { name: 'TRT Haber', url: 'https://www.trthaber.com/rss/rss.xml', category: 'news', locale: 'tr' },
      { name: 'Anadolu Ajansı', url: 'https://www.aa.com.tr/tr/rss', category: 'news', locale: 'tr' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' },
      { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', category: 'news', locale: 'en' }
    ]
  },
  
  // English
  en: {
    local: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' },
      { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', category: 'news', locale: 'en' },
      { name: 'CNN', url: 'http://rss.cnn.com/rss/edition.rss', category: 'news', locale: 'en' }
    ],
    global: [
      { name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', category: 'news', locale: 'en' }
    ]
  },
  
  // Spanish
  es: {
    local: [
      { name: 'El País', url: 'https://feeds.hearst.es/elpais/rss', category: 'news', locale: 'es' },
      { name: 'BBC Mundo', url: 'https://feeds.bbci.co.uk/mundo/rss.xml', category: 'news', locale: 'es' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' }
    ]
  },
  
  // French
  fr: {
    local: [
      { name: 'France 24', url: 'https://www.france24.com/fr/rss', category: 'news', locale: 'fr' },
      { name: 'Le Monde', url: 'https://www.lemonde.fr/rss/une.xml', category: 'news', locale: 'fr' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' }
    ]
  },
  
  // Portuguese
  pt: {
    local: [
      { name: 'Globo', url: 'https://g1.globo.com/rss/g1/', category: 'news', locale: 'pt' },
      { name: 'RTP', url: 'https://www.rtp.pt/noticias/rss', category: 'news', locale: 'pt' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' }
    ]
  },
  
  // Russian
  ru: {
    local: [
      { name: 'RT', url: 'https://russian.rt.com/rss', category: 'news', locale: 'ru' },
      { name: 'TASS', url: 'https://tass.ru/rss/v2.xml', category: 'news', locale: 'ru' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' }
    ]
  },
  
  // Chinese
  zh: {
    local: [
      { name: 'China Daily', url: 'https://www.chinadaily.com.cn/rss/china_rss.xml', category: 'news', locale: 'zh' },
      { name: 'Xinhua', url: 'http://www.xinhuanet.com/english/rss/englishrss.xml', category: 'news', locale: 'en' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' }
    ]
  },
  
  // Arabic
  ar: {
    local: [
      { name: 'Al Jazeera Arabic', url: 'https://www.aljazeera.net/rss/all.xml', category: 'news', locale: 'ar' },
      { name: 'BBC Arabic', url: 'https://feeds.bbci.co.uk/arabic/rss.xml', category: 'news', locale: 'ar' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' }
    ]
  },
  
  // Hindi
  hi: {
    local: [
      { name: 'Times of India', url: 'https://timesofindia.indiatimes.com/rssfeeds/1221656.cms', category: 'news', locale: 'hi' },
      { name: 'NDTV', url: 'https://feeds.feedburner.com/ndtvnews-top-stories', category: 'news', locale: 'hi' }
    ],
    global: [
      { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'news', locale: 'en' }
    ]
  }
};

/**
 * Get feed sources for a specific locale and tab
 */
export const getFeedSources = (locale: string, tab: 'all' | 'local' | 'global'): FeedSource[] => {
  const sources = FEED_SOURCES[locale] || FEED_SOURCES['en']; // fallback to English
  
  switch (tab) {
    case 'local':
      return sources.local;
    case 'global':
      return sources.global;
    case 'all':
    default:
      return [...sources.local, ...sources.global];
  }
};

/**
 * Category keywords for search prioritization
 */
export const CATEGORY_KEYWORDS = {
  economy: ['economy', 'finance', 'ekonomi', 'finans', 'market', 'stock', 'business'],
  sports: ['football', 'soccer', 'basketball', 'spor', 'sport', 'game', 'match'],
  technology: ['technology', 'tech', 'space', 'spacex', 'teknoloji', 'bilim', 'science'],
  health: ['health', 'medical', 'sağlık', 'tıp', 'medicine', 'covid', 'virus'],
  politics: ['politics', 'election', 'government', 'politika', 'seçim', 'hükümet']
};

/**
 * Determine category from text content
 */
export const getCategoryFromText = (text: string): string | null => {
  const lowerText = text.toLowerCase();
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      return category;
    }
  }
  
  return null;
};