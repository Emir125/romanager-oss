import { FeedSource, SupportedLocale } from '@/types';

/**
 * RSS Feed sources configuration
 * Maps locales to their respective local and global RSS feeds
 */
export const FEED_SOURCES: Record<SupportedLocale, FeedSource[]> = {
  tr: [
    // Local Turkish sources
    { name: 'NTV', url: 'https://www.ntv.com.tr/gundem.rss', locale: 'tr', isLocal: true },
    { name: 'TRT Haber', url: 'https://www.trthaber.com/sondakika.rss', locale: 'tr', isLocal: true },
    { name: 'Anadolu Ajansı', url: 'https://www.aa.com.tr/tr/rss/default?cat=guncel', locale: 'tr', isLocal: true },
    // Global sources
    { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', locale: 'tr', isLocal: false },
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'tr', isLocal: false },
  ],
  en: [
    // Local English sources
    { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', locale: 'en', isLocal: true },
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'en', isLocal: true },
    { name: 'CNN', url: 'http://rss.cnn.com/rss/edition.rss', locale: 'en', isLocal: true },
    // Global sources
    { name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', locale: 'en', isLocal: false },
  ],
  es: [
    // Local Spanish sources
    { name: 'El País', url: 'https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/portada', locale: 'es', isLocal: true },
    { name: 'BBC Mundo', url: 'https://feeds.bbci.co.uk/mundo/rss.xml', locale: 'es', isLocal: true },
    // Global sources
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'es', isLocal: false },
  ],
  fr: [
    // Local French sources
    { name: 'France 24', url: 'https://www.france24.com/fr/rss', locale: 'fr', isLocal: true },
    { name: 'Le Monde', url: 'https://www.lemonde.fr/rss/une.xml', locale: 'fr', isLocal: true },
    // Global sources
    { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', locale: 'fr', isLocal: false },
  ],
  pt: [
    // Local Portuguese sources
    { name: 'Globo', url: 'https://g1.globo.com/rss/g1/', locale: 'pt', isLocal: true },
    { name: 'BBC Brasil', url: 'https://feeds.bbci.co.uk/portuguese/rss.xml', locale: 'pt', isLocal: true },
    // Global sources
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'pt', isLocal: false },
  ],
  ru: [
    // Local Russian sources
    { name: 'RT', url: 'https://www.rt.com/rss/', locale: 'ru', isLocal: true },
    { name: 'BBC Russian', url: 'https://feeds.bbci.co.uk/russian/rss.xml', locale: 'ru', isLocal: true },
    // Global sources
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'ru', isLocal: false },
  ],
  zh: [
    // Local Chinese sources
    { name: 'China Daily', url: 'http://www.chinadaily.com.cn/rss/world_rss.xml', locale: 'zh', isLocal: true },
    { name: 'BBC Chinese', url: 'https://feeds.bbci.co.uk/zhongwen/simp/rss.xml', locale: 'zh', isLocal: true },
    // Global sources
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'zh', isLocal: false },
  ],
  ar: [
    // Local Arabic sources
    { name: 'Al Jazeera Arabic', url: 'https://www.aljazeera.net/xml/rss/all.xml', locale: 'ar', isLocal: true },
    { name: 'BBC Arabic', url: 'https://feeds.bbci.co.uk/arabic/rss.xml', locale: 'ar', isLocal: true },
    // Global sources
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'ar', isLocal: false },
  ],
  hi: [
    // Local Hindi sources
    { name: 'Times of India', url: 'https://timesofindia.indiatimes.com/rssfeeds/1221656.cms', locale: 'hi', isLocal: true },
    { name: 'BBC Hindi', url: 'https://feeds.bbci.co.uk/hindi/rss.xml', locale: 'hi', isLocal: true },
    // Global sources
    { name: 'Reuters', url: 'http://feeds.reuters.com/reuters/topNews', locale: 'hi', isLocal: false },
  ],
};

/**
 * Get RSS feeds for a specific locale
 * @param locale - The locale to get feeds for
 * @param type - Filter by feed type: 'all', 'local', or 'global'
 */
export function getFeedsForLocale(
  locale: SupportedLocale,
  type: 'all' | 'local' | 'global' = 'all'
): FeedSource[] {
  const feeds = FEED_SOURCES[locale] || FEED_SOURCES.en;
  
  if (type === 'local') {
    return feeds.filter(feed => feed.isLocal);
  } else if (type === 'global') {
    return feeds.filter(feed => !feed.isLocal);
  }
  
  return feeds;
}

/**
 * Get all feed URLs for a locale
 * @param locale - The locale to get feed URLs for
 * @param type - Filter by feed type
 */
export function getFeedUrls(
  locale: SupportedLocale,
  type: 'all' | 'local' | 'global' = 'all'
): string[] {
  return getFeedsForLocale(locale, type).map(feed => feed.url);
}

/**
 * Get friendly source name from URL
 * @param url - RSS feed URL
 * @param locale - Current locale
 */
export function getSourceName(url: string, locale: SupportedLocale): string {
  const allFeeds = Object.values(FEED_SOURCES).flat();
  const feed = allFeeds.find(f => f.url === url);
  return feed?.name || new URL(url).hostname;
}
