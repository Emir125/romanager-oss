import { parseString } from 'xml2js';
import { Article, FeedSource } from '../models/Article';

/**
 * RSS Service for fetching and parsing RSS feeds
 * Handles multiple feeds, deduplication, and error handling
 */
export class RssService {
  private static readonly FETCH_TIMEOUT = 10000; // 10 seconds
  private static readonly MAX_RETRIES = 2;
  private static readonly CACHE_DURATION = 8 * 60 * 60 * 1000; // 8 hours in milliseconds

  /**
   * Fetch articles from multiple RSS feeds
   * @param feedSources Array of feed sources to fetch from
   * @returns Promise resolving to array of articles
   */
  static async fetchAllFeeds(feedSources: FeedSource[]): Promise<Article[]> {
    try {
      // Fetch all feeds in parallel with error handling
      const fetchPromises = feedSources.map(source => 
        this.fetchRss(source).catch(error => {
          console.warn(`Failed to fetch ${source.name}:`, error);
          return []; // Return empty array on error to not break Promise.all
        })
      );

      const results = await Promise.all(fetchPromises);
      
      // Flatten all results
      const allArticles = results.flat();
      
      // Remove duplicates based on link
      const uniqueArticles = this.deduplicateByLink(allArticles);
      
      // Sort by publication date (newest first)
      uniqueArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
      
      // Filter articles from last 8 hours
      const cutoffTime = new Date(Date.now() - this.CACHE_DURATION);
      const recentArticles = uniqueArticles.filter(article => 
        article.publishedAt >= cutoffTime
      );
      
      return recentArticles;
    } catch (error) {
      console.error('Error fetching feeds:', error);
      throw error;
    }
  }

  /**
   * Fetch and parse a single RSS feed
   * @param feedSource Feed source configuration
   * @returns Promise resolving to array of articles
   */
  private static async fetchRss(feedSource: FeedSource): Promise<Article[]> {
    let lastError: Error | null = null;
    
    // Retry mechanism
    for (let attempt = 0; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        const response = await this.fetchWithTimeout(feedSource.url, this.FETCH_TIMEOUT);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const xmlText = await response.text();
        const articles = await this.parseRssXml(xmlText, feedSource);
        
        return articles;
      } catch (error) {
        lastError = error as Error;
        console.warn(`Attempt ${attempt + 1} failed for ${feedSource.name}:`, error);
        
        // Wait before retry (exponential backoff)
        if (attempt < this.MAX_RETRIES) {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
        }
      }
    }
    
    throw lastError || new Error(`Failed to fetch ${feedSource.name} after ${this.MAX_RETRIES + 1} attempts`);
  }

  /**
   * Fetch with timeout support
   */
  private static async fetchWithTimeout(url: string, timeout: number): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Flux RSS Reader/1.0',
          'Accept': 'application/rss+xml, application/xml, text/xml'
        }
      });
      
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  /**
   * Parse RSS XML to Article objects
   */
  private static async parseRssXml(xmlText: string, feedSource: FeedSource): Promise<Article[]> {
    return new Promise((resolve, reject) => {
      parseString(xmlText, { trim: true, normalize: true }, (err, result) => {
        if (err) {
          reject(new Error(`XML parsing error for ${feedSource.name}: ${err.message}`));
          return;
        }

        try {
          const articles: Article[] = [];
          
          // Handle both RSS and Atom formats
          const items = result.rss?.channel?.[0]?.item || 
                       result.feed?.entry || 
                       [];

          for (const item of items) {
            const article = this.parseRssItem(item, feedSource);
            if (article) {
              articles.push(article);
            }
          }
          
          resolve(articles);
        } catch (parseError) {
          reject(new Error(`Error processing RSS items for ${feedSource.name}: ${parseError}`));
        }
      });
    });
  }

  /**
   * Parse individual RSS item to Article
   */
  private static parseRssItem(item: any, feedSource: FeedSource): Article | null {
    try {
      // Extract title
      const title = this.extractText(item.title) || 
                   this.extractText(item['title']) ||
                   'Untitled';

      // Extract link
      const link = this.extractText(item.link) || 
                  this.extractText(item.guid) ||
                  item.link?.[0]?.['$']?.href ||
                  '';

      if (!link) {
        console.warn(`No link found for article: ${title}`);
        return null;
      }

      // Extract description/summary
      let summary = this.extractText(item.description) ||
                   this.extractText(item.summary) ||
                   this.extractText(item['content:encoded']) ||
                   '';
      
      // Strip HTML and truncate
      summary = this.stripHtml(summary).substring(0, 300);

      // Extract image
      const image = this.extractImage(item);

      // Extract publication date
      const publishedAt = this.parseDate(
        this.extractText(item.pubDate) ||
        this.extractText(item.published) ||
        this.extractText(item['dc:date'])
      );

      return {
        title: title.trim(),
        summary: summary.trim(),
        link: this.normalizeUrl(link),
        image,
        source: feedSource.name,
        publishedAt
      };
    } catch (error) {
      console.warn(`Error parsing RSS item:`, error);
      return null;
    }
  }

  /**
   * Extract text content from RSS field
   */
  private static extractText(field: any): string {
    if (!field) return '';
    
    if (typeof field === 'string') return field;
    if (Array.isArray(field) && field.length > 0) {
      return typeof field[0] === 'string' ? field[0] : field[0]._ || '';
    }
    if (typeof field === 'object' && field._) {
      return field._;
    }
    
    return '';
  }

  /**
   * Extract image URL from RSS item
   */
  private static extractImage(item: any): string | null {
    // Try various image fields
    const imageFields = [
      item.enclosure?.[0]?.['$']?.url,
      item['media:content']?.[0]?.['$']?.url,
      item['media:thumbnail']?.[0]?.['$']?.url,
      item.image?.[0],
      item['itunes:image']?.[0]?.['$']?.href
    ];

    for (const field of imageFields) {
      if (field && typeof field === 'string' && this.isValidImageUrl(field)) {
        return field;
      }
    }

    // Try to extract from description HTML
    const description = this.extractText(item.description);
    if (description) {
      const imgMatch = description.match(/<img[^>]+src="([^"]+)"/i);
      if (imgMatch && imgMatch[1] && this.isValidImageUrl(imgMatch[1])) {
        return imgMatch[1];
      }
    }

    return null;
  }

  /**
   * Check if URL is a valid image URL
   */
  private static isValidImageUrl(url: string): boolean {
    try {
      const parsedUrl = new URL(url);
      const pathname = parsedUrl.pathname.toLowerCase();
      return /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(pathname) ||
             url.includes('image') ||
             url.includes('photo');
    } catch {
      return false;
    }
  }

  /**
   * Parse date string to Date object
   */
  private static parseDate(dateString: string): Date {
    if (!dateString) return new Date();
    
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? new Date() : date;
  }

  /**
   * Strip HTML tags from text
   */
  private static stripHtml(html: string): string {
    return html
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/&nbsp;/g, ' ') // Replace &nbsp; with space
      .replace(/&amp;/g, '&') // Replace &amp; with &
      .replace(/&lt;/g, '<')  // Replace &lt; with <
      .replace(/&gt;/g, '>')  // Replace &gt; with >
      .replace(/&quot;/g, '"') // Replace &quot; with "
      .replace(/\s+/g, ' ')    // Replace multiple spaces with single space
      .trim();
  }

  /**
   * Normalize URL by removing tracking parameters and trailing slashes
   */
  private static normalizeUrl(url: string): string {
    try {
      const parsedUrl = new URL(url);
      
      // Remove common tracking parameters
      const trackingParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
      trackingParams.forEach(param => {
        parsedUrl.searchParams.delete(param);
      });
      
      // Remove trailing slash
      if (parsedUrl.pathname.endsWith('/') && parsedUrl.pathname.length > 1) {
        parsedUrl.pathname = parsedUrl.pathname.slice(0, -1);
      }
      
      return parsedUrl.toString();
    } catch {
      return url; // Return original if URL parsing fails
    }
  }

  /**
   * Remove duplicate articles based on normalized link
   */
  private static deduplicateByLink(articles: Article[]): Article[] {
    const seen = new Set<string>();
    const unique: Article[] = [];
    
    for (const article of articles) {
      const normalizedLink = this.normalizeUrl(article.link);
      if (!seen.has(normalizedLink)) {
        seen.add(normalizedLink);
        unique.push(article);
      }
    }
    
    return unique;
  }
}