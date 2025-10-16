export type Article = {
  title: string;
  summary: string;
  link: string;
  image?: string | null;
  source: string;
  publishedAt: string; // ISO
  scope?: 'local' | 'global' | 'all';
};
