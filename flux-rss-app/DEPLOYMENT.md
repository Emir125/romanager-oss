# Flux RSS - Deployment Guide

## 🚀 Quick Start

### Development Mode

```bash
cd flux-rss-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## 📦 Deployment Options

### 1. Vercel (Recommended)

Vercel is the easiest way to deploy Next.js apps:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd flux-rss-app
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### 2. Docker

Build and run with Docker:

```bash
# Build image
docker build -t flux-rss-app .

# Run container
docker run -p 3000:3000 flux-rss-app
```

### 3. Static Export (Optional)

For static hosting (Netlify, GitHub Pages, etc.):

```bash
# Update next.config.js
# Add: output: 'export'

npm run build
# Static files will be in /out directory
```

**Note**: Some features (like API routes) won't work with static export.

### 4. Node.js Server

Deploy to any Node.js hosting:

```bash
# Build
npm run build

# Start (requires Node.js 18+)
NODE_ENV=production npm start
```

## 🔧 Environment Configuration

### Required Environment Variables

Create `.env.local` file (optional):

```env
# API Configuration (if using custom RSS proxy)
NEXT_PUBLIC_RSS_PROXY_URL=https://your-proxy.com/api/rss

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### CORS Proxy Setup

If RSS feeds have CORS issues, you can:

1. **Use the built-in API route**: `/api/rss?url=<RSS_URL>`
2. **Deploy a CORS proxy**: Use services like `cors-anywhere`
3. **Server-side fetching**: Fetch RSS on server, serve to client

## 🌐 Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records

### Other Platforms
Configure DNS A/CNAME records to point to your hosting provider.

## 📊 Performance Optimization

### 1. Image Optimization

Next.js automatically optimizes images. For external RSS images:

```javascript
// In next.config.js, add domains:
images: {
  domains: ['example.com', 'cdn.example.com'],
}
```

### 2. Caching Strategy

- **Client-side**: localStorage (8-hour refresh)
- **Server-side**: Add Redis/Memcached for RSS caching
- **CDN**: Use Vercel Edge Network or Cloudflare

### 3. RSS Fetch Optimization

Consider implementing:
- Server-side caching of RSS feeds
- Background refresh jobs (cron)
- Rate limiting

## 🔒 Security Checklist

- [ ] Enable HTTPS (automatic with Vercel)
- [ ] Set up CSP headers
- [ ] Validate RSS URLs before fetching
- [ ] Sanitize HTML content from RSS
- [ ] Implement rate limiting for API routes
- [ ] Add security headers

### Security Headers (next.config.js)

```javascript
async headers() {
  return [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin',
        },
      ],
    },
  ];
},
```

## 📱 PWA Configuration

The app is PWA-ready with `manifest.json`. To enhance:

1. **Add Service Worker**:
   - Create `public/sw.js`
   - Register in `app/layout.tsx`
   - Cache RSS data offline

2. **Update manifest.json**:
   - Add proper icons (192x192, 512x512)
   - Set theme colors
   - Configure display mode

## 🧪 Pre-Deployment Testing

```bash
# 1. Run build
npm run build

# 2. Test production build locally
npm start

# 3. Check all features:
- [ ] RSS feeds load correctly
- [ ] Theme switching works
- [ ] Language switching works
- [ ] Offline mode functions
- [ ] Search is responsive
- [ ] Article detail pages work
- [ ] Settings save correctly
```

## 📈 Monitoring & Analytics

### Add Google Analytics

```typescript
// app/layout.tsx
import Script from 'next/script';

// In <body>:
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
  strategy="afterInteractive"
/>
```

### Error Tracking

Consider adding:
- Sentry for error tracking
- LogRocket for session replay
- Vercel Analytics (free with Vercel)

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test (if tests exist)
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 🌍 Multi-Region Deployment

For global performance:

1. **Vercel**: Automatic edge deployment
2. **Cloudflare Pages**: Global CDN
3. **AWS CloudFront**: Custom CDN setup

## 📝 Deployment Checklist

- [ ] Build passes without errors
- [ ] All environment variables set
- [ ] Domain/SSL configured
- [ ] RSS feeds accessible
- [ ] CORS configured (if needed)
- [ ] Analytics installed
- [ ] Error tracking enabled
- [ ] Performance monitoring active
- [ ] Security headers configured
- [ ] PWA manifest updated
- [ ] Icons uploaded (192x192, 512x512)
- [ ] README updated with production URL

## 🆘 Troubleshooting

### RSS Feeds Not Loading

1. Check CORS policy
2. Use `/api/rss` proxy route
3. Verify RSS URLs are accessible
4. Check rate limiting

### Build Failures

1. Clear `.next` folder: `rm -rf .next`
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Check Node.js version (18+)
4. Review error logs

### Performance Issues

1. Enable image optimization
2. Implement server-side caching
3. Use CDN for static assets
4. Reduce bundle size (check bundle analyzer)

---

**Ready to deploy!** Choose your platform and follow the steps above.

For support, refer to:
- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- Project README.md
