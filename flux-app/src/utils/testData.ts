import { Article } from '../models/Article';

/**
 * Test data for development and testing
 * Mock RSS articles for offline testing and development
 */

export const TEST_ARTICLES: Article[] = [
  {
    title: "SpaceX launches new rocket to International Space Station",
    summary: "SpaceX has successfully launched its latest Falcon 9 rocket carrying supplies and scientific equipment to the International Space Station. The mission marks another milestone in commercial space transportation.",
    link: "https://example.com/spacex-launch-2024",
    image: "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=800&q=80",
    source: "Space News",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
  },
  {
    title: "Global markets rise on optimism about economic recovery",
    summary: "Stocks around the world climbed higher today as investors showed renewed confidence in the global economic recovery. Technology and healthcare sectors led the gains.",
    link: "https://example.com/markets-rise-2024",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    source: "Financial Times",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
  },
  {
    title: "New breakthrough in artificial intelligence research announced",
    summary: "Researchers at leading universities have announced a significant breakthrough in machine learning that could revolutionize how AI systems understand and process natural language.",
    link: "https://example.com/ai-breakthrough-2024",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    source: "Tech Today",
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
  },
  {
    title: "Climate summit reaches historic agreement on emissions",
    summary: "World leaders at the international climate summit have reached a historic agreement to reduce global carbon emissions by 50% over the next decade. The deal includes binding commitments from major economies.",
    link: "https://example.com/climate-agreement-2024",
    image: "https://images.unsplash.com/photo-1569163139394-de44cb4e4d66?w=800&q=80",
    source: "Environmental News",
    publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000) // 8 hours ago
  },
  {
    title: "Major football transfer shakes up European leagues",
    summary: "One of the world's top football players has completed a surprise transfer to a new club, setting a new record for transfer fees and sending shockwaves through European football.",
    link: "https://example.com/football-transfer-2024",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    source: "Sports World",
    publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000) // 12 hours ago
  },
  {
    title: "Healthcare innovation promises new treatment for rare diseases",
    summary: "A groundbreaking medical treatment developed through gene therapy research shows promising results for treating rare genetic disorders that previously had no cure.",
    link: "https://example.com/healthcare-innovation-2024",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    source: "Medical Journal",
    publishedAt: new Date(Date.now() - 16 * 60 * 60 * 1000) // 16 hours ago
  },
  {
    title: "Electric vehicle sales surge as prices drop globally",
    summary: "Electric vehicle sales have reached record levels this quarter as manufacturers reduce prices and governments increase incentives for clean transportation adoption.",
    link: "https://example.com/ev-sales-surge-2024",
    image: "https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=800&q=80",
    source: "Auto News",
    publishedAt: new Date(Date.now() - 20 * 60 * 60 * 1000) // 20 hours ago
  },
  {
    title: "Cryptocurrency market shows signs of recovery after volatility",
    summary: "Major cryptocurrencies have stabilized and shown upward momentum following weeks of market volatility, with institutional investors returning to digital assets.",
    link: "https://example.com/crypto-recovery-2024",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&q=80",
    source: "Crypto Daily",
    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
  }
];

/**
 * Get test articles for development
 * @param count Number of articles to return
 * @returns Array of test articles
 */
export const getTestArticles = (count?: number): Article[] => {
  if (count && count < TEST_ARTICLES.length) {
    return TEST_ARTICLES.slice(0, count);
  }
  return TEST_ARTICLES;
};

/**
 * Simulate RSS fetch delay for testing
 * @param articles Articles to return
 * @param delay Delay in milliseconds
 * @returns Promise resolving to articles after delay
 */
export const simulateRssFetch = (
  articles: Article[] = TEST_ARTICLES,
  delay: number = 2000
): Promise<Article[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(articles);
    }, delay);
  });
};