import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useTranslation } from '../localization/simpleI18n';
import AppStateManager from '../state/AppState';
import ArticleCard from '../components/ArticleCard';
import ShimmerLoader from '../components/ShimmerLoader';
import ErrorRetry from '../components/ErrorRetry';
import SearchBar from '../components/SearchBar';
import TabBar from '../components/TabBar';
import { Article } from '../models/Article';

const HomeContainer = styled.div`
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
  justify-content: space-between;
`;

const AppTitle = styled.h1`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize['2xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text};
  margin: 0;
`;

const SearchToggleButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.colors.textSecondary};
  cursor: pointer;
  padding: ${props => props.theme.spacing[2]};
  border-radius: ${props => props.theme.borderRadius.full};
  transition: all ${props => props.theme.animations.normal} ease;
  
  &:hover {
    background: ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.text};
  }
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[4]};
`;

const SearchSection = styled.div`
  margin-bottom: ${props => props.theme.spacing[4]};
`;

const ArticlesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const NoResultsContainer = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing[8]};
  color: ${props => props.theme.colors.textSecondary};
`;

const NoResultsIcon = styled.div`
  font-size: 48px;
  margin-bottom: ${props => props.theme.spacing[4]};
  opacity: 0.5;
`;

const NoResultsTitle = styled.h3`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.lg};
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[2]} 0;
`;

const NoResultsMessage = styled.p`
  font-family: ${props => props.theme.typography.fontFamily.primary};
  font-size: ${props => props.theme.typography.fontSize.sm};
  font-weight: ${props => props.theme.typography.fontWeight.normal};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
`;

const HomeScreen: React.FC = () => {
  const { t } = useTranslation();
  const [state, setState] = useState(AppStateManager.getState());
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = AppStateManager.subscribe(setState);
    AppStateManager.loadPreferences();
    return unsubscribe;
  }, []);

  const handleArticleClick = (article: Article) => {
    // Navigate to article detail (will be implemented later)
    console.log('Article clicked:', article);
  };

  const handleSearch = (query: string) => {
    AppStateManager.setSearchQuery(query);
  };

  const handleTabChange = (tab: 'all' | 'local' | 'global') => {
    AppStateManager.setActiveTab(tab);
  };

  const handleRetry = () => {
    AppStateManager.refresh();
  };

  const toggleSearch = () => {
    setIsSearchVisible(!isSearchVisible);
    if (isSearchVisible) {
      AppStateManager.setSearchQuery('');
    }
  };

  const filteredArticles = AppStateManager.getFilteredArticles();

  return (
    <HomeContainer>
      <Header>
        <HeaderContent>
          <AppTitle>{t('app.title')}</AppTitle>
          <SearchToggleButton onClick={toggleSearch} aria-label="Search">
            🔍
          </SearchToggleButton>
        </HeaderContent>
      </Header>

      <MainContent>
        <SearchSection>
          <SearchBar
            onSearch={handleSearch}
            isVisible={isSearchVisible}
            onToggle={toggleSearch}
          />
        </SearchSection>

        <TabBar
          activeTab={state.activeTab}
          onTabChange={handleTabChange}
        />

        {state.isLoading && state.articles.length === 0 ? (
          <ShimmerLoader count={6} />
        ) : state.error ? (
          <ErrorRetry
            error={state.error}
            onRetry={handleRetry}
            isOffline={state.isOffline}
          />
        ) : filteredArticles.length === 0 ? (
          <NoResultsContainer>
            <NoResultsIcon>🔍</NoResultsIcon>
            <NoResultsTitle>{t('home.noResults')}</NoResultsTitle>
            <NoResultsMessage>
              {state.searchQuery
                ? `No articles found for "${state.searchQuery}"`
                : 'No articles available at the moment'
              }
            </NoResultsMessage>
          </NoResultsContainer>
        ) : (
          <ArticlesGrid>
            {filteredArticles.map((article, index) => (
              <ArticleCard
                key={`${article.link}-${index}`}
                article={article}
                onClick={handleArticleClick}
              />
            ))}
          </ArticlesGrid>
        )}
      </MainContent>
    </HomeContainer>
  );
};

export default HomeScreen;