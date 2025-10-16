import Parser from 'rss-parser';
import { Article } from '@/types';
import { getSourceName } from '@/utils/feedSources';

const parser = new Parser({
  timeout: 10000,
  customFields: {
    item: [
      ['media:content', 'media'],
      ['media:thumbnail', 'thumbnail'],
      ['enclosure', 'enclosure'],
    ],
  },
});

/**
 * Normalize URL for deduplication
 * Removes trailing slashes and common query parameters
 */
function normalizeUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    // Remove common tracking parameters
    urlObj.searchParams.delete('utm_source');
    urlObj.searchParams.delete('utm_medium');
    urlObj.searchParams.delete('utm_campaign');
    urlObj.searchParams.delete('ref');
    
    // Remove trailing slash
    let path = urlObj.pathname;
    if (path.endsWith('/')) {
      path = path.slice(0, -1);
    }
    urlObj.pathname = path;
    
    return urlObj.toString();
  } catch {
    return url;
  }
}

/**
 * Extract image URL from RSS item
 */
function extractImage(item: any): string | null {
  // Try media:content
  if (item.media && item.media.$ && item.media.$.url) {
    return item.media.$.url;
  }
  
  // Try media:thumbnail
  if (item.thumbnail && item.thumbnail.$ && item.thumbnail.$.url) {
    return item.thumbnail.$.url;
  }
  
  // Try enclosure
  if (item.enclosure && item.enclosure.url) {
    return item.enclosure.url;
  }
  
  // Try to extract from content
  if (item.content || item['content:encoded']) {
    const content = item.content || item['content:encoded'];
    const imgRegex = /<img[^>]+src="([^">]+)"/i;
    const match = content.match(imgRegex);
    if (match && match[1]) {
      return match[1];
    }
  }
  
  return null;
}

/**
 * Strip HTML tags from text
 */
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
}

/**
 * Truncate text to max length
 */
function truncateText(text: string, maxLength: number = 200): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

/**
 * Fetch and parse a single RSS feed
 * Returns empty array on error to prevent breaking the entire fetch
 */
async function fetchRss(url: string, locale: string): Promise<Article[]> {
  try {
    const feed = await parser.parseURL(url);
    const sourceName = getSourceName(url, locale as any);
    
    const articles: Article[] = feed.items
      .map((item) => {
        const title = item.title || 'No title';
        const rawSummary = item.contentSnippet || item.summary || item.content || '';
        const summary = truncateText(stripHtml(rawSummary));
        const link = item.link || '';
        const image = extractImage(item);
        const publishedAt = item.pubDate ? new Date(item.pubDate) : new Date();
        
        return {
          title,
          summary,
          link,
          image,
          source: sourceName,
          publishedAt,
        };
      })
      .filter((article) => article.link); // Only include articles with valid links
    
    return articles;
  } catch (error) {
    console.error(`Failed to fetch RSS from ${url}:`, error);
    return []; // Return empty array to not break parallel fetching
  }
}

/**
 * Deduplicate articles by normalized link
 */
function deduplicateArticles(articles: Article[]): Article[] {
  const seen = new Set<string>();
  const unique: Article[] = [];
  
  for (const article of articles) {
    const normalizedLink = normalizeUrl(article.link);
    if (!seen.has(normalizedLink)) {
      seen.add(normalizedLink);
      unique.push(article);
    }
  }
  
  return unique;
}

/**
 * Filter articles published within the last N hours
 */
function filterRecentArticles(articles: Article[], hours: number = 8): Article[] {
  const cutoffTime = Date.now() - hours * 60 * 60 * 1000;
  return articles.filter((article) => article.publishedAt.getTime() >= cutoffTime);
}

/**
 * Fetch all RSS feeds in parallel
 * @param urls - Array of RSS feed URLs
 * @param locale - Current locale for source naming
 * @returns Deduplicated and sorted articles
 */
export async function fetchAllFeeds(urls: string[], locale: string): Promise<Article[]> {
  // Fetch all feeds in parallel
  const results = await Promise.all(urls.map((url) => fetchRss(url, locale)));
  
  // Flatten results
  const allArticles = results.flat();
  
  // Deduplicate by link
  const uniqueArticles = deduplicateArticles(allArticles);
  
  // Sort by published date (newest first)
  uniqueArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  
  // Filter articles older than 8 hours
  const recentArticles = filterRecentArticles(uniqueArticles, 8);
  
  return recentArticles;
}

/**
 * Retry fetching with exponential backoff
 */
export async function fetchWithRetry(
  urls: string[],
  locale: string,
  maxRetries: number = 2
): Promise<Article[]> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const articles = await fetchAllFeeds(urls, locale);
      if (articles.length > 0) {
        return articles;
      }
      // If no articles, retry
      if (attempt < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
      }
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }
      // Wait before retrying
      await new Promise((resolve) => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
    }
  }
  return [];
}
