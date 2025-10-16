import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../state/ThemeContext';
import { useApp } from '../state/AppContext';

/**
 * TabBar component
 * Shows All, Local, Global tabs for news filtering
 */
export const TabBar: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { state, dispatch } = useApp();

  const styles = createStyles(theme);

  const tabs = [
    { key: 'all' as const, label: t('tabs.all') },
    { key: 'local' as const, label: t('tabs.local') },
    { key: 'global' as const, label: t('tabs.global') },
  ];

  const handleTabPress = (tabKey: 'all' | 'local' | 'global') => {
    dispatch({ type: 'SET_SELECTED_TAB', payload: tabKey });
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = state.selectedTab === tab.key;
        
        return (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tab,
              isActive && styles.activeTab,
            ]}
            onPress={() => handleTabPress(tab.key)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                isActive && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

/**
 * Create styles based on theme
 */
const createStyles = (theme: any) => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: theme.colors.surface,
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    tab: {
      flex: 1,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.lg,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: theme.spacing.xs,
    },
    activeTab: {
      backgroundColor: theme.colors.primary,
    },
    tabText: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.textSecondary,
      fontFamily: theme.typography.fontFamily,
    },
    activeTabText: {
      color: '#FFFFFF',
      fontWeight: theme.typography.fontWeight.semibold,
    },
  });
};