const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());

const PORT = process.env.PROXY_PORT ? Number(process.env.PROXY_PORT) : 5174;

function isValidHttpUrl(candidate) {
  try {
    const u = new URL(candidate);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch (_) {
    return false;
  }
}

async function fetchWithRetry(url, opts = {}) {
  const { retries = 2, timeout = 10000 } = opts;
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, { timeout, headers: { 'User-Agent': 'FluxRSS/1.0 (+https://example.com)' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      return text;
    } catch (err) {
      lastErr = err;
      if (attempt === retries) break;
      await new Promise((r) => setTimeout(r, 300 * (attempt + 1)));
    }
  }
  throw lastErr;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/rss', async (req, res) => {
  const url = req.query.url;
  if (!url || typeof url !== 'string' || !isValidHttpUrl(url)) {
    return res.status(400).json({ error: 'Invalid url parameter' });
  }
  try {
    const xml = await fetchWithRetry(url);
    res.set('Content-Type', 'application/xml; charset=utf-8');
    res.send(xml);
  } catch (err) {
    res.status(502).json({ error: 'Upstream fetch failed', details: String(err) });
  }
});

app.listen(PORT, () => {
  console.log(`Flux RSS proxy listening on http://localhost:${PORT}`);
});
