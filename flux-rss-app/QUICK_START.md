# Flux RSS - Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Navigate to Project Directory

```bash
cd /workspace/flux-rss-app
```

### Step 2: Install Dependencies (if not already installed)

```bash
npm install
```

### Step 3: Run the App

#### Development Mode (Recommended for Testing)
```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

#### Production Mode
```bash
npm run build
npm start
```

---

## 📱 Using the App

### First Launch

1. **App Opens** → Detects your system language
2. **Loads RSS Feeds** → Shows loading skeleton
3. **Displays News** → Cards with image, title, summary

### Main Features

#### 🔍 Search News
1. Click the **search icon** (🔍) in top right
2. Type your search query
3. Results filter in real-time
4. Try keywords: "economy", "sports", "tech" for category prioritization

#### 📑 Switch Tabs
- **All**: Shows local + global news
- **Local**: Only local sources for your language
- **Global**: Only international sources

#### 🌙 Change Theme
1. Click **settings icon** (⚙️) in top right
2. Select **Theme**:
   - System (follows device)
   - Light
   - Dark

#### 🌍 Change Language
1. Go to **Settings**
2. Select **Language**
3. Choose from 8 languages
4. UI updates + new RSS feeds load

#### 📰 Read Articles
1. Click any **article card**
2. See full details with hero image
3. Click **"Read Original"** to open source

#### ↻ Refresh News
- **Pull down** on article list (mobile/touch)
- Or refresh browser
- Auto-refreshes every 8 hours

#### ✈️ Offline Mode
1. Load the app once (to cache articles)
2. Disconnect internet
3. App shows cached articles
4. Click **"Retry"** when back online

---

## 🎨 What You'll See

### Home Screen
```
┌─────────────────────────────────┐
│  Flux — RSS              🔍  ⚙️  │ ← Header
├─────────────────────────────────┤
│  All  │  Local  │  Global       │ ← Tabs
├─────────────────────────────────┤
│  ┌───────────────────────────┐  │
│  │  [Article Image]          │  │
│  │  Article Title Here       │  │
│  │  Summary text...          │  │
│  │  Source • 2h ago          │  │
│  └───────────────────────────┘  │ ← Article Card
│                                  │
│  ┌───────────────────────────┐  │
│  │  [Another Article]        │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘
```

### Article Detail
```
┌─────────────────────────────────┐
│  ← Back                          │
├─────────────────────────────────┤
│                                  │
│  [Large Hero Image]              │
│                                  │
│  Big Article Title               │
│                                  │
│  Source • Time                   │
│  ─────────────────────────       │
│                                  │
│  Full article summary...         │
│                                  │
│  ┌──────────────────┐            │
│  │  Read Original ➜ │            │
│  └──────────────────┘            │
└─────────────────────────────────┘
```

### Settings Screen
```
┌─────────────────────────────────┐
│  ← Settings                      │
├─────────────────────────────────┤
│  Language                        │
│  ┌─────────────────────────────┐│
│  │ 🇬🇧 English         ✓       ││
│  │ 🇹🇷 Türkçe                  ││
│  │ 🇪🇸 Español                 ││
│  └─────────────────────────────┘│
│                                  │
│  Theme                           │
│  ┌─────────────────────────────┐│
│  │ 💻 System           ✓       ││
│  │ ☀️ Light                     ││
│  │ 🌙 Dark                      ││
│  └─────────────────────────────┘│
└─────────────────────────────────┘
```

---

## 🧪 Test These Features

### ✅ Test Checklist

1. **Homepage**
   - [ ] Articles load and display
   - [ ] Images show (or placeholder)
   - [ ] Skeleton loading appears first

2. **Search**
   - [ ] Click search icon to open
   - [ ] Type "sports" → see sports articles prioritized
   - [ ] Clear search → all articles return

3. **Tabs**
   - [ ] Click "Local" → see only local sources
   - [ ] Click "Global" → see only global sources
   - [ ] Click "All" → see everything

4. **Theme**
   - [ ] Go to Settings → Theme
   - [ ] Switch to Dark → background turns dark
   - [ ] Switch to Light → background turns light

5. **Language**
   - [ ] Go to Settings → Language
   - [ ] Select Turkish → UI changes to Turkish
   - [ ] New Turkish RSS sources load

6. **Article Detail**
   - [ ] Click any article card
   - [ ] Hero image displays large
   - [ ] "Read Original" button works

7. **Offline**
   - [ ] Disconnect internet
   - [ ] Refresh page
   - [ ] See "You're offline" message
   - [ ] Cached articles still show

8. **Pull to Refresh**
   - [ ] Scroll to top
   - [ ] Pull down (on touch device)
   - [ ] See refresh indicator
   - [ ] Articles update

---

## 🐛 Troubleshooting

### Articles Not Loading?
```bash
# Check if RSS feeds are accessible
curl -I https://feeds.bbci.co.uk/news/rss.xml

# If blocked, the app has a CORS proxy at /api/rss
```

### Build Errors?
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Port 3000 Already in Use?
```bash
# Use different port
PORT=3001 npm run dev
```

---

## 📊 Performance Tips

1. **First Load**: May take 5-10s to fetch all RSS feeds
2. **Subsequent Loads**: Uses 8-hour cache (instant)
3. **Search**: Debounced 300ms (smooth typing)
4. **Images**: Lazy loaded (scroll to load)

---

## 🎯 Supported Browsers

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🔗 Useful Links

- **Home**: http://localhost:3000
- **Settings**: http://localhost:3000/settings
- **API Proxy**: http://localhost:3000/api/rss?url=<RSS_URL>

---

## 📝 Example Use Cases

### Use Case 1: Morning News Routine
1. Open app (8-hour cache refreshes automatically)
2. Browse "All" tab for mixed news
3. Switch to "Local" for regional updates
4. Search "tech" for technology news

### Use Case 2: Travel Mode
1. Before travel: Load app to cache articles
2. During flight: Read cached articles offline
3. After landing: App auto-refreshes with new articles

### Use Case 3: Multi-Language Reading
1. Start in English
2. Switch to Spanish in Settings
3. Read El País and BBC Mundo
4. Switch back to English anytime

---

## 🎨 Customization

### Add Your Own RSS Feeds

Edit `utils/feedSources.ts`:

```typescript
export const FEED_SOURCES = {
  en: [
    {
      name: 'My Blog',
      url: 'https://myblog.com/rss',
      locale: 'en',
      isLocal: true
    },
    // ... other feeds
  ]
}
```

### Change Refresh Interval

Edit `types/index.ts`:

```typescript
export const TIME_CONSTANTS = {
  REFRESH_INTERVAL: 4 * 60 * 60 * 1000, // 4 hours instead of 8
}
```

---

## 🚀 Next Steps

1. ✅ **Run the app**: `npm run dev`
2. 📱 **Test all features** using the checklist above
3. 🎨 **Customize** RSS feeds or styling
4. 🌍 **Deploy** using DEPLOYMENT.md guide
5. 📈 **Monitor** usage and performance

---

**You're all set! Enjoy your personalized news experience with Flux RSS! 📰✨**

For questions or issues, refer to:
- README.md (detailed documentation)
- FEATURES.md (acceptance criteria)
- DEPLOYMENT.md (deployment guide)
- PROJECT_SUMMARY.md (project overview)
