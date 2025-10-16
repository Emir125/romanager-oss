import React, { createContext, useContext, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Theme, getTheme } from '../utils/theme';
import { useApp } from './AppContext';

/**
 * Theme context interface
 */
interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
}

/**
 * Theme context
 */
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Theme provider component
 */
export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { state } = useApp();
  const systemColorScheme = useColorScheme();
  
  const theme = getTheme(state.themeMode, systemColorScheme);
  const isDark = theme === getTheme('dark' as any, null);

  const contextValue: ThemeContextType = {
    theme,
    isDark,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to use theme context
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};