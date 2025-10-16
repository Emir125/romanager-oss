# Flux — Global Smart News App

![Flux RSS](https://img.shields.io/badge/Flux-RSS-007AFF?style=for-the-badge)

**Flux** is a modern, minimal, and responsive RSS news aggregator that combines local and global news sources based on your system language. Get a beautiful, card-based news experience with support for 8 languages.

## ✨ Features

### 🌍 Multi-Language Support
- **8 Languages**: Turkish, English, Spanish, French, Portuguese, Russian, Chinese, Arabic, Hindi
- Automatic system language detection
- Easy manual language switching

### 📰 Smart News Aggregation
- Combines local and global RSS sources
- Automatic refresh every 8 hours
- Pull-to-refresh for manual updates
- Intelligent article deduplication
- Smart category-based search

### 🎨 Modern UI/UX
- Minimal, card-based design
- Responsive layout (mobile, tablet, desktop)
- Dark/Light/System theme support
- Smooth animations and transitions
- Hero image expansion on article detail

### 🔌 Offline Support
- Local caching with 8-hour refresh cycle
- Offline article viewing
- Automatic fallback to cached content

### 🔍 Advanced Search
- Real-time search with debouncing
- Search in titles and summaries
- Category-based prioritization (Economy, Sports, Tech, Politics, Health, Entertainment)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd flux-rss-app

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
flux-rss-app/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── article/[id]/      # Article detail page
│   ├── settings/          # Settings page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ArticleCard.tsx    # Article card component
│   ├── ArticleCardSkeleton.tsx
│   ├── Header.tsx         # App header with search
│   ├── TabBar.tsx         # Feed type tabs
│   ├── ArticleList.tsx    # Article list with pull-to-refresh
│   └── ...
├── services/              # Business logic
│   └── rssService.ts      # RSS fetching and parsing
├── store/                 # State management
│   └── useStore.ts        # Zustand store
├── utils/                 # Utilities
│   ├── feedSources.ts     # RSS feed configuration
│   ├── storage.ts         # Local storage utilities
│   └── helpers.ts         # Helper functions
├── locales/               # i18n translations
│   ├── en.json
│   ├── tr.json
│   └── ...
└── types/                 # TypeScript types
    └── index.ts
```

## 🌐 RSS Sources

The app includes pre-configured RSS sources for each supported language:

### Turkish (tr)
- NTV, TRT Haber, Anadolu Ajansı + Global sources

### English (en)
- BBC News, Reuters, CNN + Global sources

### Spanish (es)
- El País, BBC Mundo + Global sources

### French (fr)
- France 24, Le Monde + Global sources

### Portuguese (pt)
- Globo, BBC Brasil + Global sources

### Russian (ru)
- RT, BBC Russian + Global sources

### Chinese (zh)
- China Daily, BBC Chinese + Global sources

### Arabic (ar)
- Al Jazeera Arabic, BBC Arabic + Global sources

### Hindi (hi)
- Times of India, BBC Hindi + Global sources

## 🎨 Design Specifications

### Color Palette
- **Primary**: #007AFF (Blue)
- **Secondary**: #FF9500 (Orange)
- **Accent**: #34C759 (Green)
- **Light Background**: #FAFAFA
- **Dark Background**: #121212

### Typography
- Font Family: Inter, Roboto

### Card Design
- Border Radius: 16px
- Margin: 12px
- Shadow: Subtle elevation (2)

## 🔧 Configuration

### Adding Custom RSS Feeds

Edit `utils/feedSources.ts` to add or modify RSS sources:

```typescript
export const FEED_SOURCES: Record<SupportedLocale, FeedSource[]> = {
  en: [
    { 
      name: 'Your Source', 
      url: 'https://example.com/rss', 
      locale: 'en', 
      isLocal: true 
    },
    // ...
  ],
};
```

### Adjusting Refresh Interval

Edit `types/index.ts`:

```typescript
export const TIME_CONSTANTS = {
  REFRESH_INTERVAL: 8 * 60 * 60 * 1000, // Change to desired interval
};
```

## 🧪 Testing

The app includes various features that can be tested:

1. **Offline Mode**: Disable network to test cached content
2. **Language Switching**: Test UI translations in Settings
3. **Theme Switching**: Test light/dark/system themes
4. **Search**: Test category prioritization with keywords like "economy", "sports", "tech"
5. **Pull to Refresh**: Swipe down on article list to refresh

## 📱 PWA Support

Flux can be installed as a Progressive Web App:

1. Open the app in a browser
2. Look for "Install" or "Add to Home Screen" option
3. Install for native app-like experience

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- RSS feeds from various news organizations
- Built with Next.js, React, TypeScript, and Tailwind CSS
- State management with Zustand
- RSS parsing with rss-parser

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

**Made with ❤️ for news enthusiasts worldwide**
