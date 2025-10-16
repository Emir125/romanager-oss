import { Article } from '../models/Article';
import { getCategoryFromText, CATEGORY_KEYWORDS } from './feedSources';

/**
 * Search and filtering utilities for articles
 */

/**
 * Filter articles based on search query with category prioritization
 * @param articles Array of articles to filter
 * @param query Search query string
 * @returns Filtered and sorted articles
 */
export const filterArticles = (articles: Article[], query: string): Article[] => {
  if (!query.trim()) {
    return articles;
  }

  const normalizedQuery = query.toLowerCase().trim();
  
  // Basic text matching
  const matchingArticles = articles.filter(article =>
    article.title.toLowerCase().includes(normalizedQuery) ||
    article.summary.toLowerCase().includes(normalizedQuery) ||
    article.source.toLowerCase().includes(normalizedQuery)
  );

  // If no matches, return empty array
  if (matchingArticles.length === 0) {
    return [];
  }

  // Determine if query matches any category keywords
  const detectedCategory = getCategoryFromText(normalizedQuery);
  
  if (detectedCategory) {
    // Sort articles with category prioritization
    return sortArticlesByCategory(matchingArticles, detectedCategory);
  }

  // Return articles sorted by relevance score
  return sortArticlesByRelevance(matchingArticles, normalizedQuery);
};

/**
 * Sort articles by category relevance
 * @param articles Articles to sort
 * @param category Target category
 * @returns Sorted articles with category matches first
 */
const sortArticlesByCategory = (articles: Article[], category: string): Article[] => {
  const categoryKeywords = CATEGORY_KEYWORDS[category as keyof typeof CATEGORY_KEYWORDS] || [];
  
  return articles.sort((a, b) => {
    const aScore = getCategoryScore(a, categoryKeywords);
    const bScore = getCategoryScore(b, categoryKeywords);
    
    if (aScore !== bScore) {
      return bScore - aScore; // Higher score first
    }
    
    // If same category score, sort by publication date
    return b.publishedAt.getTime() - a.publishedAt.getTime();
  });
};

/**
 * Calculate category relevance score for an article
 * @param article Article to score
 * @param keywords Category keywords
 * @returns Relevance score (higher is better)
 */
const getCategoryScore = (article: Article, keywords: string[]): number => {
  let score = 0;
  const text = `${article.title} ${article.summary}`.toLowerCase();
  
  keywords.forEach(keyword => {
    const keywordLower = keyword.toLowerCase();
    
    // Title matches are worth more
    if (article.title.toLowerCase().includes(keywordLower)) {
      score += 3;
    }
    
    // Summary matches
    if (article.summary.toLowerCase().includes(keywordLower)) {
      score += 1;
    }
    
    // Exact word matches are worth more than partial matches
    const words = text.split(/\s+/);
    if (words.includes(keywordLower)) {
      score += 2;
    }
  });
  
  return score;
};

/**
 * Sort articles by search relevance
 * @param articles Articles to sort
 * @param query Search query
 * @returns Sorted articles by relevance
 */
const sortArticlesByRelevance = (articles: Article[], query: string): Article[] => {
  return articles.sort((a, b) => {
    const aScore = getRelevanceScore(a, query);
    const bScore = getRelevanceScore(b, query);
    
    if (aScore !== bScore) {
      return bScore - aScore; // Higher score first
    }
    
    // If same relevance score, sort by publication date
    return b.publishedAt.getTime() - a.publishedAt.getTime();
  });
};

/**
 * Calculate relevance score for search query
 * @param article Article to score
 * @param query Search query
 * @returns Relevance score (higher is better)
 */
const getRelevanceScore = (article: Article, query: string): number => {
  let score = 0;
  const queryLower = query.toLowerCase();
  const titleLower = article.title.toLowerCase();
  const summaryLower = article.summary.toLowerCase();
  
  // Exact title match
  if (titleLower === queryLower) {
    score += 100;
  }
  
  // Title starts with query
  if (titleLower.startsWith(queryLower)) {
    score += 50;
  }
  
  // Title contains query
  if (titleLower.includes(queryLower)) {
    score += 20;
  }
  
  // Summary contains query
  if (summaryLower.includes(queryLower)) {
    score += 10;
  }
  
  // Count word matches in title (higher weight)
  const queryWords = queryLower.split(/\s+/);
  const titleWords = titleLower.split(/\s+/);
  const summaryWords = summaryLower.split(/\s+/);
  
  queryWords.forEach(queryWord => {
    if (queryWord.length > 2) { // Ignore very short words
      // Exact word matches in title
      if (titleWords.includes(queryWord)) {
        score += 15;
      }
      
      // Exact word matches in summary
      if (summaryWords.includes(queryWord)) {
        score += 5;
      }
      
      // Partial word matches
      titleWords.forEach(titleWord => {
        if (titleWord.includes(queryWord) && titleWord !== queryWord) {
          score += 3;
        }
      });
      
      summaryWords.forEach(summaryWord => {
        if (summaryWord.includes(queryWord) && summaryWord !== queryWord) {
          score += 1;
        }
      });
    }
  });
  
  return score;
};

/**
 * Get search suggestions based on article content
 * @param articles Array of articles
 * @param limit Maximum number of suggestions
 * @returns Array of search suggestions
 */
export const getSearchSuggestions = (articles: Article[], limit: number = 10): string[] => {
  const wordFrequency = new Map<string, number>();
  
  // Extract words from titles and summaries
  articles.forEach(article => {
    const text = `${article.title} ${article.summary}`;
    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove punctuation
      .split(/\s+/)
      .filter(word => word.length > 3); // Only words longer than 3 characters
    
    words.forEach(word => {
      wordFrequency.set(word, (wordFrequency.get(word) || 0) + 1);
    });
  });
  
  // Sort by frequency and return top suggestions
  return Array.from(wordFrequency.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
};

/**
 * Highlight search terms in text
 * @param text Text to highlight
 * @param query Search query
 * @returns Text with highlighted terms (for display purposes)
 */
export const highlightSearchTerms = (text: string, query: string): string => {
  if (!query.trim()) {
    return text;
  }
  
  const queryWords = query.toLowerCase().split(/\s+/);
  let highlightedText = text;
  
  queryWords.forEach(word => {
    if (word.length > 2) {
      const regex = new RegExp(`(${word})`, 'gi');
      highlightedText = highlightedText.replace(regex, '**$1**');
    }
  });
  
  return highlightedText;
};