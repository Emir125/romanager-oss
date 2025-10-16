import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'expo-router';
import { Article } from '../models/Article';
import { useApp } from '../state/AppContext';
import { useTheme } from '../state/ThemeContext';
import { ArticleCard } from '../components/ArticleCard';
import { LoadingScreen } from '../components/ShimmerLoader';
import { ErrorRetry } from '../components/ErrorRetry';
import { SearchBar } from '../components/SearchBar';
import { TabBar } from '../components/TabBar';

/**
 * HomeScreen component
 * Main screen showing news articles with search, tabs, and refresh functionality
 */
export const HomeScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const { state, refreshNews, isOffline, filteredArticles } = useApp();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const styles = createStyles(theme);

  /**
   * Handle article press - navigate to detail screen
   */
  const handleArticlePress = useCallback((article: Article) => {
    router.push({
      pathname: '/article/[id]',
      params: { 
        id: encodeURIComponent(article.link),
        article: JSON.stringify(article)
      }
    });
  }, [router]);

  /**
   * Handle pull to refresh
   */
  const handleRefresh = useCallback(async () => {
    await refreshNews();
  }, [refreshNews]);

  /**
   * Toggle search bar
   */
  const toggleSearch = useCallback(() => {
    setIsSearchExpanded(!isSearchExpanded);
  }, [isSearchExpanded]);

  /**
   * Render article item
   */
  const renderArticleItem = useCallback(({ item }: { item: Article }) => (
    <ArticleCard
      article={item}
      onPress={handleArticlePress}
    />
  ), [handleArticlePress]);

  /**
   * Render empty state
   */
  const renderEmptyState = () => {
    if (state.isLoading) {
      return null;
    }

    if (isOffline) {
      return (
        <ErrorRetry
          onRetry={handleRefresh}
          isOffline={true}
        />
      );
    }

    if (state.searchQuery && filteredArticles.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="search"
            size={64}
            color={theme.colors.textSecondary}
          />
          <Text style={styles.emptyTitle}>{t('home.noResults')}</Text>
          <Text style={styles.emptyMessage}>
            Try searching for different keywords
          </Text>
        </View>
      );
    }

    if (filteredArticles.length === 0) {
      return (
        <ErrorRetry
          message="No articles available. Pull to refresh."
          onRetry={handleRefresh}
        />
      );
    }

    return null;
  };

  /**
   * Render header
   */
  const renderHeader = () => (
    <View style={styles.header}>
      {!isSearchExpanded ? (
        <View style={styles.headerContent}>
          <Text style={styles.title}>{t('app.title')}</Text>
          <TouchableOpacity
            onPress={toggleSearch}
            style={styles.searchButton}
            activeOpacity={0.7}
          >
            <Ionicons
              name="search"
              size={24}
              color={theme.colors.text}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={toggleSearch}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color={theme.colors.text}
            />
          </TouchableOpacity>
          <Text style={styles.searchTitle}>Search</Text>
        </View>
      )}
      
      <SearchBar
        isExpanded={isSearchExpanded}
        onToggle={toggleSearch}
      />
    </View>
  );

  // Show loading screen on initial load
  if (state.isLoading && filteredArticles.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        {renderHeader()}
        <TabBar />
        <LoadingScreen />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      <TabBar />
      
      <FlatList
        data={filteredArticles}
        renderItem={renderArticleItem}
        keyExtractor={(item) => item.link}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={state.isLoading}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        ListEmptyComponent={renderEmptyState}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews={true}
        getItemLayout={(data, index) => ({
          length: 300, // Approximate item height
          offset: 300 * index,
          index,
        })}
      />
    </SafeAreaView>
  );
};

/**
 * Create styles based on theme
 */
const createStyles = (theme: any) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      ...theme.shadows.sm,
    },
    headerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      height: 56,
    },
    title: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      fontFamily: theme.typography.fontFamily,
    },
    searchTitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text,
      fontFamily: theme.typography.fontFamily,
      flex: 1,
      marginLeft: theme.spacing.md,
    },
    searchButton: {
      padding: theme.spacing.sm,
    },
    backButton: {
      padding: theme.spacing.sm,
    },
    listContent: {
      paddingVertical: theme.spacing.sm,
      flexGrow: 1,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.xl,
    },
    emptyTitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      textAlign: 'center',
      marginTop: theme.spacing.lg,
      marginBottom: theme.spacing.sm,
      fontFamily: theme.typography.fontFamily,
    },
    emptyMessage: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      fontFamily: theme.typography.fontFamily,
    },
  });
};