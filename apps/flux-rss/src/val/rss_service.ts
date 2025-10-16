import type { Article } from './types';

function stripHtml(html: string): string {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const text = tmp.textContent || tmp.innerText || '';
  return text.replace(/\s+/g, ' ').trim();
}

function normalizeLink(url: string): string {
  try{
    const u = new URL(url);
    u.hash = '';
    u.searchParams.forEach((_v, k) => {
      if (/^utm_/i.test(k)) u.searchParams.delete(k);
    });
    const normalized = u.toString().replace(/\/$/, '');
    return normalized;
  }catch{
    return url;
  }
}

async function fetchXml(url: string): Promise<string> {
  const res = await fetch(`/api/rss?url=${encodeURIComponent(url)}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.text();
}

function parseDate(input?: string | null): string | null {
  if (!input) return null;
  const d = new Date(input);
  if (!isNaN(d.getTime())) return d.toISOString();
  // Try RFC822 like formats by letting Date parse; otherwise null
  return null;
}

export async function fetchRss(url: string): Promise<Article[]> {
  try{
    const xml = await fetchXml(url);
    const doc = new DOMParser().parseFromString(xml, 'text/xml');

    const items: Article[] = [];

    // RSS 2.0
    doc.querySelectorAll('channel > item').forEach((item) => {
      const title = item.querySelector('title')?.textContent || '';
      const link = item.querySelector('link')?.textContent || '';
      const description = item.querySelector('description')?.textContent || '';
      const pubDate = item.querySelector('pubDate')?.textContent || item.querySelector('dc\\:date')?.textContent || '';

      // Image via enclosure or media:content
      let image: string | null = null;
      const encUrl = item.querySelector('enclosure')?.getAttribute('url');
      if (encUrl) image = encUrl;
      const mediaContent = item.querySelector('media\\:content');
      if (!image && mediaContent?.getAttribute('url')) image = mediaContent.getAttribute('url');

      items.push({
        title: title.trim(),
        summary: stripHtml(description).slice(0, 320),
        link: link.trim(),
        image: image || null,
        source: (new URL(link).hostname.replace('www.', '')),
        publishedAt: parseDate(pubDate) || new Date().toISOString(),
      });
    });

    // Atom
    if (items.length === 0){
      doc.querySelectorAll('entry').forEach((entry) => {
        const title = entry.querySelector('title')?.textContent || '';
        const linkEl = entry.querySelector('link[rel="alternate"]') || entry.querySelector('link');
        const link = linkEl?.getAttribute('href') || '';
        const summary = entry.querySelector('summary')?.textContent || entry.querySelector('content')?.textContent || '';
        const updated = entry.querySelector('updated')?.textContent || entry.querySelector('published')?.textContent || '';
        // Try media:thumbnail
        const thumb = entry.querySelector('media\\:thumbnail')?.getAttribute('url') || null;

        items.push({
          title: title.trim(),
          summary: stripHtml(summary).slice(0, 320),
          link: link.trim(),
          image: thumb,
          source: (new URL(link).hostname.replace('www.', '')),
          publishedAt: parseDate(updated) || new Date().toISOString(),
        });
      });
    }

    return items;
  }catch{
    return [];
  }
}

export async function fetchAllFeeds(urls: string[]): Promise<Article[]> {
  const tasks = urls.map((u) => fetchRss(u).catch(() => [] as Article[]));
  const results = await Promise.all(tasks);
  const all = results.flat();
  const seen = new Set<string>();
  const unique: Article[] = [];
  for (const a of all){
    const key = normalizeLink(a.link);
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({ ...a, link: key });
  }
  unique.sort((a,b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  const cutoff = Date.now() - 8 * 60 * 60 * 1000;
  const recent = unique.filter((a) => new Date(a.publishedAt).getTime() >= cutoff);
  return recent;
}

export function relativeTime(iso: string): string {
  const diffSec = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diffSec < 3600) return `${Math.max(1, Math.floor(diffSec / 60))}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}
