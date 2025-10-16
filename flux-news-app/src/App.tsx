import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import { setLanguage, initializeLanguage } from './localization/simpleI18n';
import { createTheme, Theme } from './styles/theme';
import AppStateManager from './state/AppState';
import HomeScreen from './screens/HomeScreen';
import ArticleDetailScreen from './screens/ArticleDetailScreen';
import SettingsScreen from './screens/SettingsScreen';
import { Article, ThemeMode } from './models/Article';

const AppContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.background};
  color: ${props => props.theme.colors.text};
  transition: background-color ${props => props.theme.animations.normal} ease,
              color ${props => props.theme.animations.normal} ease;
`;

const AppContent = styled.div`
  min-height: 100vh;
`;

// Navigation wrapper component
const NavigationWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [state, setState] = useState(AppStateManager.getState());

  useEffect(() => {
    const unsubscribe = AppStateManager.subscribe(setState);
    return unsubscribe;
  }, []);

  // Handle back navigation
  useEffect(() => {
    const handleBackButton = () => {
      if (location.pathname !== '/') {
        navigate(-1);
      }
    };

    window.addEventListener('popstate', handleBackButton);
    return () => window.removeEventListener('popstate', handleBackButton);
  }, [location, navigate]);

  return <>{children}</>;
};

// Main App component
const App: React.FC = () => {
  const [state, setState] = useState(AppStateManager.getState());
  const [theme, setTheme] = useState<Theme>(createTheme('system'));

  useEffect(() => {
    const unsubscribe = AppStateManager.subscribe(setState);
    return unsubscribe;
  }, []);

  // Update theme when theme mode changes
  useEffect(() => {
    const newTheme = createTheme(state.themeMode);
    setTheme(newTheme);
  }, [state.themeMode]);

  // Update language when locale changes
  useEffect(() => {
    setLanguage(state.locale);
  }, [state.locale]);

  // Handle system theme changes
  useEffect(() => {
    if (state.themeMode === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => {
        setTheme(createTheme('system'));
      };

      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [state.themeMode]);

  return (
    <ThemeProvider theme={theme}>
      <AppContainer>
        <Router>
          <NavigationWrapper>
            <AppContent>
              <Routes>
                <Route path="/" element={<HomeScreen />} />
                <Route 
                  path="/article/:articleId" 
                  element={<ArticleDetailRoute />} 
                />
                <Route 
                  path="/settings" 
                  element={<SettingsScreen onBack={() => window.history.back()} />} 
                />
              </Routes>
            </AppContent>
          </NavigationWrapper>
        </Router>
      </AppContainer>
    </ThemeProvider>
  );
};

// Article detail route component
const ArticleDetailRoute: React.FC = () => {
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you'd get the article ID from the URL params
    // and fetch the article data. For now, we'll use a placeholder.
    const articleId = window.location.pathname.split('/article/')[1];
    
    // For demo purposes, we'll create a mock article
    // In a real implementation, you'd fetch this from your state or API
    const mockArticle: Article = {
      title: "Sample Article Title",
      summary: "This is a sample article summary that demonstrates the article detail view functionality.",
      link: "https://example.com/article",
      image: "https://picsum.photos/800/400",
      source: "Example News",
      publishedAt: new Date(),
    };

    setArticle(mockArticle);
    setLoading(false);
  }, []);

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!article) {
    return <div>Article not found</div>;
  }

  return (
    <ArticleDetailScreen 
      article={article} 
      onBack={handleBack} 
    />
  );
};

export default App;