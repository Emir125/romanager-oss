import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../state/ThemeContext';

/**
 * ErrorRetry component props
 */
interface ErrorRetryProps {
  message?: string;
  onRetry: () => void;
  isOffline?: boolean;
}

/**
 * ErrorRetry component
 * Shows error message with retry button
 */
export const ErrorRetry: React.FC<ErrorRetryProps> = ({
  message,
  onRetry,
  isOffline = false,
}) => {
  const { theme } = useTheme();
  const { t } = useTranslation();

  const styles = createStyles(theme);

  const displayMessage = message || 
    (isOffline ? t('home.offlineMessage') : t('errors.fetchError'));

  const title = isOffline ? t('home.offline') : t('errors.genericError');

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons
          name={isOffline ? 'cloud-offline' : 'alert-circle'}
          size={64}
          color={theme.colors.textSecondary}
        />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{displayMessage}</Text>

      <TouchableOpacity
        style={styles.retryButton}
        onPress={onRetry}
        activeOpacity={0.8}
      >
        <Ionicons
          name="refresh"
          size={20}
          color="#FFFFFF"
          style={styles.retryIcon}
        />
        <Text style={styles.retryText}>{t('app.retry')}</Text>
      </TouchableOpacity>
    </View>
  );
};

/**
 * Create styles based on theme
 */
const createStyles = (theme: any) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.xl,
      backgroundColor: theme.colors.background,
    },
    iconContainer: {
      marginBottom: theme.spacing.lg,
    },
    title: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.text,
      textAlign: 'center',
      marginBottom: theme.spacing.sm,
      fontFamily: theme.typography.fontFamily,
    },
    message: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.textSecondary,
      textAlign: 'center',
      lineHeight: theme.typography.lineHeight.normal * theme.typography.fontSize.md,
      marginBottom: theme.spacing.xl,
      fontFamily: theme.typography.fontFamily,
    },
    retryButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.md,
      borderRadius: theme.borderRadius.lg,
      ...theme.shadows.sm,
    },
    retryIcon: {
      marginRight: theme.spacing.sm,
    },
    retryText: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.semibold,
      color: '#FFFFFF',
      fontFamily: theme.typography.fontFamily,
    },
  });
};