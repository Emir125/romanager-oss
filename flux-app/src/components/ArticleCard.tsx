import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { Article } from '../models/Article';
import { useTheme } from '../state/ThemeContext';
import { formatRelativeTime } from '../utils/dateUtils';

/**
 * ArticleCard component props
 */
interface ArticleCardProps {
  article: Article;
  onPress: (article: Article) => void;
}

/**
 * ArticleCard component
 * Displays a news article in card format with image, title, summary, and metadata
 */
export const ArticleCard: React.FC<ArticleCardProps> = ({ article, onPress }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const handlePress = () => {
    onPress(article);
  };

  const styles = createStyles(theme);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      {/* Article Image */}
      <View style={styles.imageContainer}>
        {article.image ? (
          <Image
            source={{ uri: article.image }}
            style={styles.image}
            resizeMode="cover"
            defaultSource={require('../../assets/placeholder-image.png')}
          />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>📰</Text>
          </View>
        )}
      </View>

      {/* Article Content */}
      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>

        {/* Summary */}
        <Text style={styles.summary} numberOfLines={3}>
          {article.summary}
        </Text>

        {/* Footer with source and time */}
        <View style={styles.footer}>
          <Text style={styles.metadata}>
            {article.source} • {formatRelativeTime(article.publishedAt)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

/**
 * Create styles based on theme
 */
const createStyles = (theme: any) => {
  const { width } = Dimensions.get('window');
  
  return StyleSheet.create({
    container: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.xl,
      marginHorizontal: theme.spacing.md,
      marginVertical: theme.spacing.sm,
      ...theme.shadows.md,
    },
    imageContainer: {
      width: '100%',
      height: 200,
      borderTopLeftRadius: theme.borderRadius.xl,
      borderTopRightRadius: theme.borderRadius.xl,
      overflow: 'hidden',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    placeholderImage: {
      width: '100%',
      height: '100%',
      backgroundColor: theme.colors.placeholder,
      justifyContent: 'center',
      alignItems: 'center',
    },
    placeholderText: {
      fontSize: 40,
      opacity: 0.5,
    },
    content: {
      padding: theme.spacing.lg,
    },
    title: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      lineHeight: theme.typography.lineHeight.tight * theme.typography.fontSize.lg,
      marginBottom: theme.spacing.sm,
    },
    summary: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.normal,
      color: theme.colors.textSecondary,
      lineHeight: theme.typography.lineHeight.normal * theme.typography.fontSize.md,
      marginBottom: theme.spacing.md,
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    metadata: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.textSecondary,
    },
  });
};