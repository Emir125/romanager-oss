export const FEED_SOURCES: Record<string, { label: string; urls: string[]; local?: string[]; global?: string[] }> = {
  tr: {
    label: 'Türkçe',
    urls: [
      'https://www.ntv.com.tr/gundem.rss',
      'https://www.trthaber.com/rss/rss.xml',
      'https://www.aa.com.tr/tr/rss'
    ]
  },
  en: {
    label: 'English',
    urls: [
      'https://feeds.bbci.co.uk/news/rss.xml',
      'http://feeds.reuters.com/reuters/topNews',
      'http://rss.cnn.com/rss/edition.rss'
    ]
  },
  es: {
    label: 'Español',
    urls: [
      'https://feeds.hearst.es/elpais/rss',
      'https://feeds.bbci.co.uk/mundo/rss.xml'
    ]
  },
  fr: {
    label: 'Français',
    urls: [
      'https://www.france24.com/fr/rss',
      'https://www.lemonde.fr/rss/en_continu.xml'
    ]
  },
  pt: {
    label: 'Português',
    urls: [
      'https://g1.globo.com/rss/g1/',
      'https://www.rtp.pt/rss/'
    ]
  },
  ru: {
    label: 'Русский',
    urls: [
      'https://russian.rt.com/rss',
      'https://tass.com/rss/v2.xml'
    ]
  },
  zh: {
    label: '中文',
    urls: [
      'https://www.chinadaily.com.cn/rss/china_rss.xml',
      'http://www.xinhuanet.com/english/rss/china.rdf'
    ]
  },
  ar: {
    label: 'العربية',
    urls: [
      'https://www.aljazeera.net/aljazeera/rss',
      'https://feeds.bbci.co.uk/arabic/rss.xml'
    ]
  },
  hi: {
    label: 'हिंदी',
    urls: [
      'https://timesofindia.indiatimes.com/rssfeeds/1221656.cms',
      'https://feeds.bbci.co.uk/hindi/rss.xml'
    ]
  }
};

export function getDefaultLocale(): string {
  if (typeof navigator !== 'undefined'){
    const n = navigator.language || navigator.languages?.[0] || 'en';
    const code = n.split('-')[0];
    if (FEED_SOURCES[code]) return code;
  }
  return 'en';
}
