import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { useTheme } from '../state/ThemeContext';

/**
 * ShimmerLoader component props
 */
interface ShimmerLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: any;
}

/**
 * ShimmerLoader component
 * Creates a shimmer loading effect for placeholder content
 */
export const ShimmerLoader: React.FC<ShimmerLoaderProps> = ({
  width = '100%',
  height = 20,
  borderRadius = 4,
  style,
}) => {
  const { theme } = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: false,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: false,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [animatedValue]);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const styles = createStyles(theme);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius,
          opacity,
        },
        style,
      ]}
    />
  );
};

/**
 * ArticleCardSkeleton component
 * Skeleton loader for article cards
 */
export const ArticleCardSkeleton: React.FC = () => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.cardContainer}>
      {/* Image skeleton */}
      <ShimmerLoader
        width="100%"
        height={200}
        borderRadius={theme.borderRadius.xl}
        style={styles.imageSkeleton}
      />

      {/* Content skeleton */}
      <View style={styles.contentSkeleton}>
        {/* Title skeleton */}
        <ShimmerLoader
          width="90%"
          height={20}
          borderRadius={4}
          style={styles.titleSkeleton}
        />
        <ShimmerLoader
          width="70%"
          height={20}
          borderRadius={4}
          style={styles.titleSkeleton}
        />

        {/* Summary skeleton */}
        <ShimmerLoader
          width="100%"
          height={16}
          borderRadius={4}
          style={styles.summarySkeleton}
        />
        <ShimmerLoader
          width="100%"
          height={16}
          borderRadius={4}
          style={styles.summarySkeleton}
        />
        <ShimmerLoader
          width="60%"
          height={16}
          borderRadius={4}
          style={styles.summarySkeleton}
        />

        {/* Footer skeleton */}
        <ShimmerLoader
          width="40%"
          height={14}
          borderRadius={4}
          style={styles.footerSkeleton}
        />
      </View>
    </View>
  );
};

/**
 * LoadingScreen component
 * Shows multiple article card skeletons
 */
export const LoadingScreen: React.FC = () => {
  return (
    <View style={{ flex: 1 }}>
      {Array.from({ length: 4 }).map((_, index) => (
        <ArticleCardSkeleton key={index} />
      ))}
    </View>
  );
};

/**
 * Create styles based on theme
 */
const createStyles = (theme: any) => {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.colors.placeholder,
    },
    cardContainer: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.xl,
      marginHorizontal: theme.spacing.md,
      marginVertical: theme.spacing.sm,
      ...theme.shadows.md,
    },
    imageSkeleton: {
      borderTopLeftRadius: theme.borderRadius.xl,
      borderTopRightRadius: theme.borderRadius.xl,
    },
    contentSkeleton: {
      padding: theme.spacing.lg,
    },
    titleSkeleton: {
      marginBottom: theme.spacing.xs,
    },
    summarySkeleton: {
      marginBottom: theme.spacing.xs,
    },
    footerSkeleton: {
      marginTop: theme.spacing.sm,
    },
  });
};