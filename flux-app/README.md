# Flux – Global Smart News App

A modern, minimal, and fluid news aggregation app that combines local and global RSS news sources based on the user's system language.

## Features

### 🌍 Multi-language Support
- **8 supported languages**: Turkish, English, Spanish, French, Portuguese, Russian, Chinese, Arabic, Hindi
- **Automatic locale detection**: App language adapts to system settings
- **Manual language switching**: Users can override system language in settings

### 📱 Modern UI/UX
- **Card-based design**: Clean, Material Design-inspired interface
- **Dark/Light themes**: System, Light, and Dark theme options
- **Responsive layout**: Optimized for all screen sizes
- **Smooth animations**: Hero image transitions and loading states

### 🔍 Smart Search & Filtering
- **Real-time search**: Instant filtering as you type
- **Category prioritization**: Smart keyword-to-category matching
- **Advanced relevance scoring**: Articles ranked by search relevance
- **Tab filtering**: All, Local, and Global news sources

### 📰 News Aggregation
- **RSS feed integration**: Fetches from multiple reliable sources
- **Duplicate removal**: Smart deduplication based on normalized URLs
- **8-hour freshness**: Only shows articles from the last 8 hours
- **Parallel fetching**: Efficient concurrent RSS processing

### 💾 Offline Support
- **Smart caching**: Articles cached for offline reading
- **Auto-refresh**: Refreshes when cache expires (8 hours)
- **Pull-to-refresh**: Manual refresh capability
- **Offline indicators**: Clear offline state messaging

### ⚡ Performance
- **Lazy loading**: Efficient rendering of large article lists
- **Image caching**: Optimized image loading and caching
- **Debounced search**: Smooth search experience
- **Background processing**: RSS parsing in background threads

## Architecture

### Technology Stack
- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **State Management**: React Context API with useReducer
- **Internationalization**: i18next with React i18next
- **Storage**: AsyncStorage for caching
- **RSS Parsing**: xml2js for RSS/Atom feed processing
- **Styling**: StyleSheet with theme system

### Project Structure
```
flux-app/
├── app/                    # Expo Router pages
│   ├── _layout.tsx        # Root layout with providers
│   ├── index.tsx          # Home page
│   └── article/[id].tsx   # Article detail page
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ArticleCard.tsx
│   │   ├── ShimmerLoader.tsx
│   │   ├── SearchBar.tsx
│   │   ├── TabBar.tsx
│   │   └── ErrorRetry.tsx
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.tsx
│   │   └── ArticleDetailScreen.tsx
│   ├── state/             # State management
│   │   ├── AppContext.tsx
│   │   └── ThemeContext.tsx
│   ├── services/          # External services
│   │   └── rssService.ts
│   ├── models/            # TypeScript interfaces
│   │   └── Article.ts
│   ├── utils/             # Utility functions
│   │   ├── feedSources.ts
│   │   ├── dateUtils.ts
│   │   ├── searchUtils.ts
│   │   ├── theme.ts
│   │   └── testData.ts
│   └── localization/      # i18n translations
│       ├── i18n.ts
│       ├── en.json
│       ├── tr.json
│       └── es.json
└── assets/               # Static assets
    └── placeholder-image.png
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Installation

1. **Clone and navigate to the project**:
   ```bash
   cd flux-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Run on device/simulator**:
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

### Development

#### Adding New RSS Sources
Edit `src/utils/feedSources.ts` to add new RSS feeds:

```typescript
export const FEED_SOURCES = {
  en: {
    local: [
      { name: 'New Source', url: 'https://example.com/rss.xml', category: 'news', locale: 'en' }
    ],
    global: [...]
  }
};
```

#### Adding New Languages
1. Create translation file: `src/localization/[lang].json`
2. Add to i18n resources in `src/localization/i18n.ts`
3. Add to `SUPPORTED_LANGUAGES` array
4. Add feed sources in `feedSources.ts`

#### Customizing Themes
Modify theme colors in `src/utils/theme.ts`:

```typescript
export const lightTheme: Theme = {
  colors: {
    primary: '#007AFF',    // Your brand color
    secondary: '#FF9500',  // Secondary color
    // ... other colors
  }
};
```

## RSS Feed Sources

### Current Sources by Language

#### Turkish (tr)
- **NTV**: General news from Turkey
- **TRT Haber**: Turkish public broadcaster
- **Anadolu Ajansı**: Turkish news agency

#### English (en)
- **BBC News**: International news
- **Reuters**: Global news and business
- **CNN**: US and international news

#### Spanish (es)
- **El País**: Spanish newspaper
- **BBC Mundo**: BBC Spanish service

#### French (fr)
- **France 24**: French international news
- **Le Monde**: French newspaper

#### Portuguese (pt)
- **Globo**: Brazilian news
- **RTP**: Portuguese public broadcaster

#### Russian (ru)
- **RT**: Russian international news
- **TASS**: Russian news agency

#### Chinese (zh)
- **China Daily**: English-language Chinese news
- **Xinhua**: Chinese news agency

#### Arabic (ar)
- **Al Jazeera Arabic**: Middle Eastern news
- **BBC Arabic**: BBC Arabic service

#### Hindi (hi)
- **Times of India**: Indian newspaper
- **NDTV**: Indian news channel

## API Reference

### Core Models

#### Article Interface
```typescript
interface Article {
  title: string;        // Article headline
  summary: string;      // Article description/summary
  link: string;         // Original article URL
  image?: string;       // Article image URL (optional)
  source: string;       // News source name
  publishedAt: Date;    // Publication timestamp
}
```

#### AppState Interface
```typescript
interface AppState {
  articles: Article[];              // Current articles
  isLoading: boolean;              // Loading state
  themeMode: ThemeMode;            // Theme preference
  locale: string;                  // Current language
  lastFetchTime: Date | null;      // Last fetch timestamp
  searchQuery: string;             // Current search query
  selectedTab: 'all' | 'local' | 'global';  // Active tab
}
```

### Key Services

#### RssService
- `fetchAllFeeds(feedSources)`: Fetch articles from multiple RSS feeds
- `fetchRss(feedSource)`: Fetch single RSS feed
- `parseRssXml(xml, source)`: Parse RSS/Atom XML to articles
- `deduplicateByLink(articles)`: Remove duplicate articles

#### Search Utilities
- `filterArticles(articles, query)`: Filter articles with smart ranking
- `sortArticlesByCategory(articles, category)`: Category-based sorting
- `getSearchSuggestions(articles)`: Generate search suggestions

## Configuration

### Cache Settings
- **Cache duration**: 8 hours
- **Storage keys**: Defined in `AppContext.tsx`
- **Auto-refresh**: When cache expires

### Network Settings
- **Fetch timeout**: 10 seconds
- **Retry attempts**: 2
- **Parallel fetching**: All feeds fetched concurrently

### UI Settings
- **Card elevation**: 2dp shadow
- **Border radius**: 16px for cards
- **Typography**: Inter font family
- **Max visible items**: 50 (lazy loading)

## Testing

### Test Data
The app includes comprehensive test data in `src/utils/testData.ts` for development and testing:

```typescript
import { getTestArticles, simulateRssFetch } from '@/utils/testData';

// Get test articles
const articles = getTestArticles(5);

// Simulate network delay
const articles = await simulateRssFetch(getTestArticles(), 2000);
```

### Manual Testing Checklist
- [ ] App loads with system language
- [ ] RSS feeds fetch successfully
- [ ] Search filters articles correctly
- [ ] Category prioritization works
- [ ] Offline mode shows cached articles
- [ ] Pull-to-refresh updates articles
- [ ] Theme switching works
- [ ] Article detail view opens
- [ ] "Read Original" opens browser
- [ ] Tab switching filters sources

## Performance Optimizations

### Implemented Optimizations
- **Lazy loading**: FlatList with `maxToRenderPerBatch`
- **Image caching**: React Native Fast Image
- **Debounced search**: 300ms delay
- **Memoized filtering**: useMemo for article filtering
- **Background parsing**: RSS parsing doesn't block UI
- **Efficient re-renders**: Optimized component updates

### Memory Management
- **Article limit**: 50 visible items maximum
- **Image cleanup**: Automatic image cache management
- **State cleanup**: Proper cleanup in useEffect hooks

## Accessibility

### Implemented Features
- **Screen reader support**: All interactive elements labeled
- **High contrast**: WCAG compliant color ratios
- **Scalable fonts**: Respects system font size settings
- **Touch targets**: Minimum 44px touch targets
- **Focus management**: Proper focus handling

## Deployment

### Building for Production

#### iOS
```bash
expo build:ios
```

#### Android
```bash
expo build:android
```

#### Web
```bash
expo export:web
```

### Environment Variables
Create `.env` file for production settings:
```
EXPO_PUBLIC_API_TIMEOUT=10000
EXPO_PUBLIC_CACHE_DURATION=28800000
EXPO_PUBLIC_MAX_ARTICLES=50
```

## Contributing

### Development Guidelines
1. **TypeScript**: All code must be typed
2. **Comments**: Document complex functions
3. **Testing**: Add test data for new features
4. **Localization**: Add translations for new text
5. **Performance**: Consider performance impact

### Code Style
- **ESLint**: Follow Expo's ESLint config
- **Prettier**: Use consistent formatting
- **Naming**: Use descriptive variable names
- **Components**: One component per file

## Troubleshooting

### Common Issues

#### RSS Feeds Not Loading
- Check network connectivity
- Verify RSS URLs are accessible
- Check CORS policies for web deployment
- Increase timeout in `rssService.ts`

#### Search Not Working
- Verify search query trimming
- Check filter logic in `searchUtils.ts`
- Ensure debounce is working correctly

#### Theme Not Switching
- Check theme context provider setup
- Verify AsyncStorage permissions
- Ensure theme values are properly cached

#### Images Not Loading
- Check image URLs are valid
- Verify network permissions
- Test with placeholder images

### Debug Mode
Enable debug logging by setting `__DEV__` flag:
```typescript
if (__DEV__) {
  console.log('Debug information');
}
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the code documentation

---

**Flux – RSS**: Your gateway to global news, intelligently curated and beautifully presented.