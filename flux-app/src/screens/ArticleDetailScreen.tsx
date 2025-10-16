import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
  Dimensions,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Article } from '../models/Article';
import { useTheme } from '../state/ThemeContext';
import { formatDisplayDate } from '../utils/dateUtils';

/**
 * ArticleDetailScreen component
 * Shows full article details with hero image and read original functionality
 */
export const ArticleDetailScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();
  const params = useLocalSearchParams();

  const styles = createStyles(theme);

  // Parse article from params
  const article: Article = React.useMemo(() => {
    try {
      const parsedArticle = JSON.parse(params.article as string);
      return {
        ...parsedArticle,
        publishedAt: new Date(parsedArticle.publishedAt)
      };
    } catch (error) {
      console.error('Error parsing article:', error);
      // Fallback article
      return {
        title: 'Article not found',
        summary: 'Unable to load article details.',
        link: '',
        image: null,
        source: 'Unknown',
        publishedAt: new Date()
      };
    }
  }, [params.article]);

  /**
   * Handle back navigation
   */
  const handleBack = () => {
    router.back();
  };

  /**
   * Handle read original - open in browser
   */
  const handleReadOriginal = async () => {
    try {
      await WebBrowser.openBrowserAsync(article.link, {
        presentationStyle: WebBrowser.WebBrowserPresentationStyle.FORM_SHEET,
        controlsColor: theme.colors.primary,
      });
    } catch (error) {
      console.error('Error opening browser:', error);
    }
  };

  /**
   * Handle share article
   */
  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.title}\n\n${article.link}`,
        title: article.title,
        url: article.link,
      });
    } catch (error) {
      console.error('Error sharing article:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={handleBack}
          style={styles.headerButton}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={theme.colors.text}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleShare}
          style={styles.headerButton}
          activeOpacity={0.7}
        >
          <Ionicons
            name="share-outline"
            size={24}
            color={theme.colors.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image */}
        {article.image && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: article.image }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          </View>
        )}

        {/* Content */}
        <View style={styles.content}>
          {/* Title */}
          <Text style={styles.title}>{article.title}</Text>

          {/* Metadata */}
          <View style={styles.metadata}>
            <Text style={styles.source}>{article.source}</Text>
            <Text style={styles.separator}>•</Text>
            <Text style={styles.date}>
              {formatDisplayDate(article.publishedAt)}
            </Text>
          </View>

          {/* Summary/Content */}
          <Text style={styles.summary}>{article.summary}</Text>

          {/* Read Original Button */}
          <TouchableOpacity
            style={styles.readOriginalButton}
            onPress={handleReadOriginal}
            activeOpacity={0.8}
          >
            <Ionicons
              name="open-outline"
              size={20}
              color="#FFFFFF"
              style={styles.buttonIcon}
            />
            <Text style={styles.readOriginalText}>
              {t('article.readOriginal')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

/**
 * Create styles based on theme
 */
const createStyles = (theme: any) => {
  const { width, height } = Dimensions.get('window');
  
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      ...theme.shadows.sm,
    },
    headerButton: {
      padding: theme.spacing.sm,
      borderRadius: theme.borderRadius.md,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
    },
    imageContainer: {
      width: '100%',
      height: height * 0.3,
      backgroundColor: theme.colors.placeholder,
    },
    heroImage: {
      width: '100%',
      height: '100%',
    },
    content: {
      padding: theme.spacing.xl,
    },
    title: {
      fontSize: theme.typography.fontSize.xxl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      lineHeight: theme.typography.lineHeight.tight * theme.typography.fontSize.xxl,
      marginBottom: theme.spacing.lg,
      fontFamily: theme.typography.fontFamily,
    },
    metadata: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.xl,
    },
    source: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.primary,
      fontFamily: theme.typography.fontFamily,
    },
    separator: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.textSecondary,
      marginHorizontal: theme.spacing.sm,
    },
    date: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.fontFamily,
    },
    summary: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text,
      lineHeight: theme.typography.lineHeight.relaxed * theme.typography.fontSize.md,
      marginBottom: theme.spacing.xxl,
      fontFamily: theme.typography.fontFamily,
    },
    readOriginalButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.primary,
      paddingVertical: theme.spacing.lg,
      paddingHorizontal: theme.spacing.xl,
      borderRadius: theme.borderRadius.lg,
      ...theme.shadows.md,
    },
    buttonIcon: {
      marginRight: theme.spacing.sm,
    },
    readOriginalText: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.semibold,
      color: '#FFFFFF',
      fontFamily: theme.typography.fontFamily,
    },
  });
};