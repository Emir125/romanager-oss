# Flux – RSS (Web)

A modern, minimal, and responsive RSS news app. Implements the Flux spec: locale-based sources, caching, search with keyword prioritization, hero detail, and themes.

## Scripts

- `npm run dev` – Starts proxy at :5174 and Vite at :5173
- `npm run build` – Production build
- `npm run preview` – Preview production build

## Proxy

We include a small Express proxy at `/api/rss?url=` to bypass CORS and add retry/timeout. Adjust or deploy separately for production.

## Test data

You can manually seed localStorage keys for offline testing:

```js
localStorage.setItem('articles_latest', JSON.stringify([
  {"title":"SpaceX launches new rocket","summary":"SpaceX has successfully launched...","link":"https://example.com/spacex-launch","image":"https://example.com/images/spacex.jpg","source":"Example News","publishedAt":"2025-10-16T08:20:00Z"},
  {"title":"Global markets rise on optimism","summary":"Stocks around the world climbed...","link":"https://example.com/markets","image":null,"source":"Example Finance","publishedAt":"2025-10-16T07:10:00Z"}
]));
localStorage.setItem('last_fetch_time', new Date().toISOString());
```
