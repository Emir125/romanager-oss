# Flux – Global Smart News App

A modern, responsive RSS news aggregator that provides a seamless news reading experience with support for multiple languages, themes, and offline functionality.

## Features

### 🌍 **Multi-language Support**
- Automatic system language detection
- Support for 8 languages: Turkish, English, Spanish, French, Portuguese, Russian, Chinese, Arabic, Hindi
- Manual language selection in settings

### 🎨 **Modern UI/UX**
- Clean, card-based design
- Light/Dark/System theme support
- Responsive design for all screen sizes
- Smooth animations and transitions
- Accessibility-friendly interface

### 📱 **Smart News Aggregation**
- RSS feed parsing and aggregation
- Automatic deduplication by article link
- 8-hour cache system for offline reading
- Pull-to-refresh functionality
- Real-time search with category prioritization

### 🔍 **Advanced Search**
- Instant search across titles and summaries
- Category-based result prioritization
- Keyword detection for economy, sports, technology, politics, health, entertainment

### 📰 **News Sources**
- Pre-configured RSS feeds for each language
- Local and global news tabs
- Easy source management

## Technology Stack

- **React 18** with TypeScript
- **Styled Components** for styling
- **React Router** for navigation
- **React i18next** for internationalization
- **RSS Parser** for feed processing
- **Axios** for HTTP requests

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm 7.x or higher

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd flux-news-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ArticleCard.tsx
│   ├── ShimmerLoader.tsx
│   ├── ErrorRetry.tsx
│   ├── SearchBar.tsx
│   ├── TabBar.tsx
│   └── SplashScreen.tsx
├── screens/            # Main application screens
│   ├── HomeScreen.tsx
│   ├── ArticleDetailScreen.tsx
│   └── SettingsScreen.tsx
├── services/           # Business logic services
│   └── rssService.ts
├── state/              # State management
│   └── AppState.ts
├── models/             # TypeScript interfaces
│   └── Article.ts
├── utils/              # Utility functions
│   ├── feedSources.ts
│   └── helpers.ts
├── styles/             # Theme and styling
│   └── theme.ts
├── localization/       # Internationalization
│   ├── i18n.ts
│   └── locales/
│       ├── en.json
│       ├── tr.json
│       └── ... (other languages)
└── assets/             # Static assets
    ├── logos/
    └── fonts/
```

## Configuration

### RSS Feed Sources

The app comes with pre-configured RSS feeds for each supported language. You can modify the sources in `src/utils/feedSources.ts`:

```typescript
export const FEED_SOURCES: Record<SupportedLanguage, FeedSource[]> = {
  en: [
    { name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/rss.xml', category: 'general', language: 'en' },
    // ... more sources
  ],
  // ... other languages
};
```

### Adding New Languages

1. Add the language code to the `SupportedLanguage` type in `src/models/Article.ts`
2. Create a new translation file in `src/localization/locales/`
3. Add the language to the `resources` object in `src/localization/i18n.ts`
4. Add RSS sources for the new language in `src/utils/feedSources.ts`

## Features in Detail

### Caching System

- Articles are cached in localStorage
- Cache expires after 8 hours
- Offline reading capability
- Automatic background refresh when online

### Search Algorithm

- Real-time search as you type
- Searches both title and summary
- Category prioritization based on keywords
- Debounced input for performance

### Theme System

- System theme detection
- Light and dark mode support
- Smooth theme transitions
- Persistent theme preference

### Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Adaptive grid layouts
- Touch-friendly interface

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance Optimizations

- Lazy loading for images
- Debounced search input
- Efficient state management
- Minimal re-renders
- Optimized bundle size

## Accessibility

- WCAG 2.1 compliant
- Keyboard navigation support
- Screen reader friendly
- High contrast support
- Focus indicators

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Troubleshooting

### Common Issues

1. **RSS feeds not loading**: Check if the RSS URLs are accessible and CORS-enabled
2. **Images not displaying**: Some RSS feeds may have broken image links
3. **Slow performance**: Check network connection and try refreshing

### Debug Mode

Enable debug mode by setting `NODE_ENV=development` to see additional logging.

## Future Enhancements

- [ ] User-defined RSS sources
- [ ] Article bookmarking
- [ ] Push notifications
- [ ] Social sharing
- [ ] Article categories
- [ ] Reading progress tracking
- [ ] Advanced filtering options
- [ ] Export functionality