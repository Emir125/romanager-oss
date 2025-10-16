import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { useTranslation } from '../localization/simpleI18n';
import { Article } from '../models/Article';
import { formatRelativeTime } from '../utils/helpers';

interface ArticleDetailScreenProps {
  article: Article;
  onBack: () => void;
}

const heroExpand = keyframes`
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

const DetailContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.background};
`;

const Header = styled.header`
  background: ${props => props.theme.colors.surface};
  box-shadow: ${props => props.theme.shadows.sm};
  padding: ${props => props.theme.spacing[4]} 0;
  position: sticky;
  top: 0;
  z-index: ${props => props.theme.zIndex.sticky};
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing[4]};
  display: flex;
  align-items: center;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: ${props => props.theme.spacing[2]};
  border-radius: ${props => props.theme.borderRadius.full};
  transition: all ${props => props.theme.animations.normal} ease;
  margin-right: ${props => props.theme.spacing[3]};
  
  &:hover {
    background: ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.text};
  }
`;

const MainContent = styled.main`
  max-width: 800px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[4]};
`;

const HeroImage = styled.div<{ imageUrl?: string }>`
  width: 100%;
  height: 400px;
  background: ${props => props.imageUrl 
    ? `url(${props.imageUrl})` 
    : props.theme.colors.border
  };
  background-size: cover;
  background-position: center;
  border-radius: ${props => props.theme.borderRadius.lg};
  margin-bottom: ${props => props.theme.spacing[6]};
  animation: ${heroExpand} ${props => props.theme.animations.slow} ease-out;
  display: flex;
  align-items: center;
  justify-content: center;
  
  ${props => !props.imageUrl && `
    &::after {
      content: '📰';
      font-size: 48px;
      color: ${props.theme.colors.textSecondary};
      opacity: 0.5;
    }
  `}
`;

const ArticleMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${props => props.theme.spacing[4]};
  padding-bottom: ${props => props.theme.spacing[4]};
  border-bottom: 1px solid ${props => props.theme.colors.border};
`;

const Source = styled.span`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: ${props => props.theme.colors.textSecondary};
`;

const PublishedTime = styled.span`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  color: ${props => props.theme.colors.textSecondary};
`;

const ArticleTitle = styled.h1`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize['3xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[6]} 0;
  line-height: ${props => props.theme.typography.lineHeight.tight};
  text-align: center;
`;

const ArticleContent = styled.div`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.base};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  color: ${props => props.theme.colors.text};
  line-height: ${props => props.theme.typography.lineHeight.relaxed};
  margin-bottom: ${props => props.theme.spacing[8]};
  
  p {
    margin: 0 0 ${props => props.theme.spacing[4]} 0;
  }
`;

const ReadOriginalButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  background: ${props => props.theme.colors.primary};
  color: white;
  text-decoration: none;
  padding: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[6]};
  border-radius: ${props => props.theme.borderRadius.base};
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.base};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:hover {
    background: ${props => props.theme.colors.primary}dd;
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const ArticleDetailScreen: React.FC<ArticleDetailScreenProps> = ({ article, onBack }) => {
  const { t } = useTranslation();
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const handleReadOriginal = () => {
    window.open(article.link, '_blank', 'noopener,noreferrer');
  };

  return (
    <DetailContainer>
      <Header>
        <HeaderContent>
          <BackButton onClick={onBack} aria-label="Go back">
            ←
          </BackButton>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>
            {t('app.title')}
          </h2>
        </HeaderContent>
      </Header>

      <MainContent>
        <HeroImage imageUrl={article.image} />
        
        <ArticleMeta>
          <Source>{article.source}</Source>
          <PublishedTime>{formatRelativeTime(article.publishedAt)}</PublishedTime>
        </ArticleMeta>

        <ArticleTitle>{article.title}</ArticleTitle>

        <ArticleContent>
          <p>{article.summary}</p>
        </ArticleContent>

        <ReadOriginalButton
          href={article.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleReadOriginal}
        >
          <span>🔗</span>
          <span>{t('article.readOriginal')}</span>
        </ReadOriginalButton>
      </MainContent>
    </DetailContainer>
  );
};

export default ArticleDetailScreen;