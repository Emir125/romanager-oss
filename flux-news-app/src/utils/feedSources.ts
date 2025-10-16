import { FeedSource, SupportedLanguage } from '../models/Article';

/**
 * RSS Feed sources configuration
 * Maps languages to their respective news sources
 */
export const FEED_SOURCES: Record<SupportedLanguage, FeedSource[]> = {
  tr: [
    { name: 'NTV', url: 'https://www.ntv.com.tr/gundem.rss', category: 'general', language: 'tr' },
    { name: 'TRT Haber', url: 'https://www.trthaber.com/rss/rss.xml', category: 'general', language: 'tr' },
    { name: 'Anadolu Ajansı', url: 'https://www.aa.com.tr/tr/rss', category: 'general', language: 'tr' },
  ],
  en: [
    { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'general', language: 'en' },
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', category: 'general', language: 'en' },
    { name: 'CNN', url: 'http://rss.cnn.com/rss/edition.rss', category: 'general', language: 'en' },
  ],
  es: [
    { name: 'El País', url: 'https://feeds.hearst.es/elpais/rss', category: 'general', language: 'es' },
    { name: 'BBC Mundo', url: 'https://feeds.bbci.co.uk/mundo/rss.xml', category: 'general', language: 'es' },
  ],
  fr: [
    { name: 'France 24', url: 'https://www.france24.com/fr/rss', category: 'general', language: 'fr' },
    { name: 'Le Monde', url: 'https://www.lemonde.fr/rss/une.xml', category: 'general', language: 'fr' },
  ],
  pt: [
    { name: 'Globo', url: 'https://g1.globo.com/rss/g1/', category: 'general', language: 'pt' },
    { name: 'RTP', url: 'https://www.rtp.pt/noticias/rss/', category: 'general', language: 'pt' },
  ],
  ru: [
    { name: 'RT', url: 'https://russian.rt.com/rss/', category: 'general', language: 'ru' },
    { name: 'TASS', url: 'https://tass.ru/rss/v2.xml', category: 'general', language: 'ru' },
  ],
  zh: [
    { name: 'China Daily', url: 'https://www.chinadaily.com.cn/rss/china_rss.xml', category: 'general', language: 'zh' },
    { name: 'Xinhua', url: 'http://www.xinhuanet.com/english/rss.xml', category: 'general', language: 'zh' },
  ],
  ar: [
    { name: 'Al Jazeera Arabic', url: 'https://www.aljazeera.net/xml/rss/all.xml', category: 'general', language: 'ar' },
    { name: 'BBC Arabic', url: 'https://feeds.bbci.co.uk/arabic/rss.xml', category: 'general', language: 'ar' },
  ],
  hi: [
    { name: 'Times of India', url: 'https://timesofindia.indiatimes.com/rssfeeds/1221656.cms', category: 'general', language: 'hi' },
    { name: 'NDTV', url: 'https://feeds.feedburner.com/ndtvnews-top-stories', category: 'general', language: 'hi' },
  ],
};

/**
 * Get feed sources for a specific language
 */
export function getFeedSourcesForLanguage(language: SupportedLanguage): FeedSource[] {
  return FEED_SOURCES[language] || FEED_SOURCES.en;
}

/**
 * Get all feed sources (for 'all' tab)
 */
export function getAllFeedSources(): FeedSource[] {
  return Object.values(FEED_SOURCES).flat();
}

/**
 * Get local feed sources (same language as app)
 */
export function getLocalFeedSources(language: SupportedLanguage): FeedSource[] {
  return getFeedSourcesForLanguage(language);
}

/**
 * Get global feed sources (English + other major languages)
 */
export function getGlobalFeedSources(): FeedSource[] {
  const globalLanguages: SupportedLanguage[] = ['en', 'es', 'fr', 'pt', 'ru', 'zh', 'ar', 'hi'];
  return globalLanguages.flatMap(lang => FEED_SOURCES[lang]);
}

/**
 * Category keywords for search prioritization
 */
export const CATEGORY_KEYWORDS = {
  economy: ['economy', 'finance', 'ekonomi', 'market', 'stock', 'business', 'economic'],
  sports: ['football', 'soccer', 'basketball', 'spor', 'sport', 'game', 'match', 'championship'],
  technology: ['technology', 'tech', 'space', 'spacex', 'ai', 'artificial intelligence', 'software', 'computer'],
  politics: ['politics', 'government', 'election', 'politika', 'president', 'minister', 'parliament'],
  health: ['health', 'medical', 'sağlık', 'covid', 'pandemic', 'vaccine', 'doctor', 'hospital'],
  entertainment: ['entertainment', 'movie', 'film', 'music', 'celebrity', 'eğlence', 'show', 'concert'],
} as const;

/**
 * Get category for a search query based on keywords
 */
export function getCategoryForQuery(query: string): string | null {
  const lowerQuery = query.toLowerCase();
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(keyword => lowerQuery.includes(keyword))) {
      return category;
    }
  }
  
  return null;
}