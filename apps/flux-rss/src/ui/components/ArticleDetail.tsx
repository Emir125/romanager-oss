import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Article } from '../../val/types';
import { t } from '../../val/i18n';

export function ArticleDetail(){
  const nav = useNavigate();
  const location = useLocation();
  const article = (location.state?.article as Article) || null;

  if (!article){
    return (
      <div className="container">
        <button onClick={() => nav(-1)} className="retry" style={{ marginTop: 16 }}>← {t('actions.back')}</button>
        <div className="offline">{t('noResults')}</div>
      </div>
    );
  }

  return (
    <div className="container detail">
      <button onClick={() => nav(-1)} className="retry" style={{ marginTop: 16, alignSelf:'flex-start' }}>← {t('actions.back')}</button>
      {article.image ? (
        <motion.img layoutId={article.link} className="hero" src={article.image} alt="" />
      ) : null}
      <h1 className="title">{article.title}</h1>
      <div className="summary">{article.summary}</div>
      <div className="actions">
        <a className="button" href={article.link} target="_blank" rel="noopener noreferrer">
          {t('readOriginal')}
        </a>
      </div>
    </div>
  );
}
