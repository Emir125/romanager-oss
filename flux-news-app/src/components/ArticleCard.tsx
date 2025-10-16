import React from 'react';
import styled from 'styled-components';
import { Article } from '../models/Article';
import { formatRelativeTime, truncateText } from '../utils/helpers';

interface ArticleCardProps {
  article: Article;
  onClick: (article: Article) => void;
}

const CardContainer = styled.div`
  background: ${props => props.theme.colors.surface};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.base};
  margin: ${props => props.theme.spacing[3]};
  overflow: hidden;
  cursor: pointer;
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  background: ${props => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
`;

const ArticleImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${props => props.theme.animations.normal} ease;
  
  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`;

const PlaceholderIcon = styled.div`
  font-size: 48px;
  color: ${props => props.theme.colors.textSecondary};
  opacity: 0.5;
`;

const ContentContainer = styled.div`
  padding: ${props => props.theme.spacing[4]};
`;

const Title = styled.h3`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[2]} 0;
  line-height: ${props => props.theme.typography.lineHeight.tight};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Summary = styled.p`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0 0 ${props => props.theme.spacing[3]} 0;
  line-height: ${props => props.theme.typography.lineHeight.normal};
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.textSecondary};
`;

const Source = styled.span`
  font-weight: ${props => props.theme.typography.fontWeight.medium};
`;

const PublishedTime = styled.span`
  font-weight: ${props => props.theme.typography.fontWeight.normal};
`;

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  const handleClick = () => {
    onClick(article);
  };

  return (
    <CardContainer onClick={handleClick}>
      <ImageContainer>
        {article.image ? (
          <ArticleImage
            src={article.image}
            alt={article.title}
            loading="lazy"
            onError={(e) => {
              // Hide image if it fails to load
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <PlaceholderIcon>📰</PlaceholderIcon>
        )}
      </ImageContainer>
      
      <ContentContainer>
        <Title>{article.title}</Title>
        <Summary>{truncateText(article.summary, 150)}</Summary>
        
        <Footer>
          <Source>{article.source}</Source>
          <PublishedTime>{formatRelativeTime(article.publishedAt)}</PublishedTime>
        </Footer>
      </ContentContainer>
    </CardContainer>
  );
};

export default ArticleCard;