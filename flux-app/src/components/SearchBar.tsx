import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Text,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../state/ThemeContext';
import { useApp } from '../state/AppContext';

/**
 * SearchBar component props
 */
interface SearchBarProps {
  isExpanded: boolean;
  onToggle: () => void;
}

/**
 * SearchBar component
 * Expandable search bar with smooth animations
 */
export const SearchBar: React.FC<SearchBarProps> = ({ isExpanded, onToggle }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { state, dispatch } = useApp();
  const [localQuery, setLocalQuery] = useState(state.searchQuery);
  
  const animatedWidth = useRef(new Animated.Value(0)).current;
  const inputRef = useRef<TextInput>(null);
  const debounceRef = useRef<NodeJS.Timeout>();

  const styles = createStyles(theme);

  // Animate search bar expansion/collapse
  useEffect(() => {
    Animated.timing(animatedWidth, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();

    if (isExpanded) {
      // Focus input when expanded
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    } else {
      // Clear search when collapsed
      setLocalQuery('');
      dispatch({ type: 'CLEAR_SEARCH' });
    }
  }, [isExpanded]);

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      dispatch({ type: 'SET_SEARCH_QUERY', payload: localQuery });
    }, 300);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [localQuery, dispatch]);

  const handleTextChange = (text: string) => {
    setLocalQuery(text);
  };

  const handleClear = () => {
    setLocalQuery('');
    dispatch({ type: 'CLEAR_SEARCH' });
    inputRef.current?.focus();
  };

  const interpolatedWidth = animatedWidth.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const interpolatedOpacity = animatedWidth.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  if (!isExpanded) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: interpolatedWidth,
          opacity: interpolatedOpacity,
        },
      ]}
    >
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color={theme.colors.textSecondary}
          style={styles.searchIcon}
        />
        
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder={t('home.searchPlaceholder')}
          placeholderTextColor={theme.colors.placeholder}
          value={localQuery}
          onChangeText={handleTextChange}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
        />

        {localQuery.length > 0 && (
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            <Ionicons
              name="close-circle"
              size={20}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>
    </Animated.View>
  );
};

/**
 * Create styles based on theme
 */
const createStyles = (theme: any) => {
  return StyleSheet.create({
    container: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 56,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: theme.colors.surface,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
      borderRadius: theme.borderRadius.lg,
      paddingHorizontal: theme.spacing.md,
      height: 40,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    searchIcon: {
      marginRight: theme.spacing.sm,
    },
    input: {
      flex: 1,
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.text,
      fontFamily: theme.typography.fontFamily,
    },
    clearButton: {
      marginLeft: theme.spacing.sm,
      padding: theme.spacing.xs,
    },
  });
};