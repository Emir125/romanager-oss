import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Article } from '../../val/types';

export function ArticleCard({ article, relativeTime }: { article: Article; relativeTime: (d: string) => string }) {
  const nav = useNavigate();
  const onOpen = () => nav('/article', { state: { article } });

  return (
    <motion.div layout className="card" onClick={onOpen} role="article" aria-label={article.title}>
      {article.image ? (
        <img src={article.image} alt="" loading="lazy" />
      ) : (
        <div style={{ height: 180, display: 'grid', placeItems: 'center', background: '#e5e5e5' }}>
          <span aria-hidden>🖼️</span>
        </div>
      )}
      <div className="content">
        <h3 className="title">{article.title}</h3>
        <p className="summary">{article.summary}</p>
        <div className="footer">
          <span>{article.source}</span>
          <span>•</span>
          <time dateTime={article.publishedAt}>{relativeTime(article.publishedAt)}</time>
        </div>
      </div>
    </motion.div>
  );
}
