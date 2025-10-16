import { Article, FeedSource } from '../models/Article';

/**
 * Simple RSS Service for browser environment
 * Uses fetch API and DOMParser for RSS parsing
 */
class SimpleRssService {
  private readonly CACHE_DURATION = 8 * 60 * 60 * 1000; // 8 hours in milliseconds
  private readonly REQUEST_TIMEOUT = 10000; // 10 seconds
  private readonly MAX_RETRIES = 2;

  /**
   * Fetch all RSS feeds in parallel and return combined articles
   */
  async fetchAllFeeds(sources: FeedSource[]): Promise<Article[]> {
    const fetchPromises = sources.map(source => 
      this.fetchRssFeed(source).catch(error => {
        console.warn(`Failed to fetch ${source.name}:`, error.message);
        return []; // Return empty array on failure
      })
    );

    try {
      const results = await Promise.all(fetchPromises);
      const allArticles = results.flat();
      
      // Deduplicate by link
      const uniqueArticles = this.deduplicateByLink(allArticles);
      
      // Sort by published date (newest first)
      uniqueArticles.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
      
      // Filter articles newer than 8 hours
      const cutoffTime = new Date(Date.now() - this.CACHE_DURATION);
      return uniqueArticles.filter(article => article.publishedAt >= cutoffTime);
    } catch (error) {
      console.error('Error fetching RSS feeds:', error);
      throw new Error('Failed to fetch news articles');
    }
  }

  /**
   * Fetch a single RSS feed
   */
  private async fetchRssFeed(source: FeedSource): Promise<Article[]> {
    let retries = 0;
    
    while (retries <= this.MAX_RETRIES) {
      try {
        const response = await this.fetchWithTimeout(source.url);
        const xmlText = await response.text();
        return this.parseRssXml(xmlText, source);
      } catch (error) {
        retries++;
        if (retries > this.MAX_RETRIES) {
          throw new Error(`Failed to fetch ${source.name} after ${this.MAX_RETRIES} retries`);
        }
        // Wait before retry (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, retries) * 1000));
      }
    }
    
    return [];
  }

  /**
   * Fetch with timeout
   */
  private async fetchWithTimeout(url: string): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.REQUEST_TIMEOUT);
    
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        mode: 'cors',
        headers: {
          'Accept': 'application/rss+xml, application/xml, text/xml',
        },
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  /**
   * Parse RSS XML using DOMParser
   */
  private parseRssXml(xmlText: string, source: FeedSource): Article[] {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
      
      // Check for parsing errors
      const parseError = xmlDoc.querySelector('parsererror');
      if (parseError) {
        throw new Error('Invalid XML format');
      }
      
      // Handle both RSS and Atom feeds
      const items = xmlDoc.querySelectorAll('item, entry');
      const articles: Article[] = [];
      
      items.forEach(item => {
        try {
          const article = this.parseRssItem(item, source);
          if (article) {
            articles.push(article);
          }
        } catch (error) {
          console.warn('Error parsing RSS item:', error);
        }
      });
      
      return articles;
    } catch (error) {
      console.error('Error parsing RSS XML:', error);
      throw new Error('Failed to parse RSS feed');
    }
  }

  /**
   * Parse individual RSS item
   */
  private parseRssItem(item: Element, source: FeedSource): Article | null {
    const getTextContent = (selector: string): string => {
      const element = item.querySelector(selector);
      return element ? element.textContent || '' : '';
    };

    const getAttribute = (selector: string, attribute: string): string => {
      const element = item.querySelector(selector);
      return element ? element.getAttribute(attribute) || '' : '';
    };

    const title = getTextContent('title');
    const link = getTextContent('link');
    const description = getTextContent('description, summary, content');
    const pubDate = getTextContent('pubDate, published, updated');
    
    if (!title || !link) {
      return null;
    }

    // Extract image URL
    const imageUrl = this.extractImageUrl(item);

    return {
      title: this.cleanText(title),
      summary: this.cleanText(description),
      link: this.normalizeUrl(link),
      image: imageUrl,
      source: source.name,
      publishedAt: this.parseDate(pubDate),
      category: source.category,
    };
  }

  /**
   * Extract image URL from various RSS fields
   */
  private extractImageUrl(item: Element): string | null {
    // Try different image sources in order of preference
    const imageSelectors = [
      'enclosure[type^="image"]',
      'media:content[type^="image"]',
      'media:thumbnail',
      'image',
      'img'
    ];

    for (const selector of imageSelectors) {
      const element = item.querySelector(selector);
      if (element) {
        const url = element.getAttribute('url') || 
                   element.getAttribute('href') || 
                   element.getAttribute('src') ||
                   element.textContent;
        
        if (url && this.isValidImageUrl(url)) {
          return url;
        }
      }
    }

    // Try to extract from content/description
    const content = item.querySelector('description, summary, content');
    if (content) {
      const imgMatch = content.innerHTML.match(/<img[^>]+src="([^"]+)"/i);
      if (imgMatch && this.isValidImageUrl(imgMatch[1])) {
        return imgMatch[1];
      }
    }

    return null;
  }

  /**
   * Check if URL is a valid image
   */
  private isValidImageUrl(url: string): boolean {
    try {
      const urlObj = new URL(url);
      const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
      const pathname = urlObj.pathname.toLowerCase();
      return imageExtensions.some(ext => pathname.includes(ext)) || 
             urlObj.hostname.includes('image') ||
             urlObj.hostname.includes('img');
    } catch {
      return false;
    }
  }

  /**
   * Parse various date formats
   */
  private parseDate(dateString: string): Date {
    if (!dateString) return new Date();
    
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? new Date() : date;
  }

  /**
   * Clean and normalize text content
   */
  private cleanText(text: string): string {
    if (!text) return '';
    
    // Remove HTML tags
    const cleanText = text.replace(/<[^>]*>/g, '');
    
    // Decode HTML entities
    const textarea = document.createElement('textarea');
    textarea.innerHTML = cleanText;
    const decoded = textarea.value;
    
    // Trim and normalize whitespace
    return decoded.trim().replace(/\s+/g, ' ');
  }

  /**
   * Normalize URL by removing tracking parameters and fixing common issues
   */
  private normalizeUrl(url: string): string {
    if (!url) return '';
    
    try {
      const urlObj = new URL(url);
      
      // Remove common tracking parameters
      const trackingParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
      trackingParams.forEach(param => urlObj.searchParams.delete(param));
      
      // Remove trailing slash for consistency
      if (urlObj.pathname.endsWith('/') && urlObj.pathname.length > 1) {
        urlObj.pathname = urlObj.pathname.slice(0, -1);
      }
      
      return urlObj.toString();
    } catch {
      return url;
    }
  }

  /**
   * Deduplicate articles by link
   */
  private deduplicateByLink(articles: Article[]): Article[] {
    const seen = new Set<string>();
    return articles.filter(article => {
      const normalizedLink = this.normalizeUrl(article.link);
      if (seen.has(normalizedLink)) {
        return false;
      }
      seen.add(normalizedLink);
      return true;
    });
  }

  /**
   * Check if cache is still valid
   */
  isCacheValid(lastFetchTime: Date | null): boolean {
    if (!lastFetchTime) return false;
    return Date.now() - lastFetchTime.getTime() < this.CACHE_DURATION;
  }
}

export default new SimpleRssService();