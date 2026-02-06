import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

export interface Theme {
  background: string;
  secondaryBackground: string;
  text: string;
  secondaryText: string;
  cardBackground: string;
  border: string;
  primary: string;
  primaryDark: string;
  danger: string;
  success: string;
  warning: string;
  shadow: string;
  accent: string;
  inputBackground: string;
  modalOverlay: string;
}

const lightTheme: Theme = {
  background: '#FAFAFA',
  secondaryBackground: '#FFFFFF',
  text: '#1A1A1A',
  secondaryText: '#6B6B6B',
  cardBackground: '#FFFFFF',
  border: '#E5E5E5',
  primary: '#D4AF37', // Gold - musician's choice
  primaryDark: '#B8941F',
  danger: '#E63946',
  success: '#06D6A0',
  warning: '#F77F00',
  shadow: '#00000015',
  accent: '#8B4789', // Purple accent
  inputBackground: '#F5F5F5',
  modalOverlay: 'rgba(0, 0, 0, 0.6)',
};

const darkTheme: Theme = {
  background: '#0A0A0A',
  secondaryBackground: '#121212',
  text: '#FFFFFF',
  secondaryText: '#A0A0A0',
  cardBackground: '#1A1A1A',
  border: '#2A2A2A',
  primary: '#D4AF37', // Gold - stands out on dark
  primaryDark: '#B8941F',
  danger: '#FF4757',
  success: '#06D6A0',
  warning: '#FFA726',
  shadow: '#00000040',
  accent: '#9D50BB', // Brighter purple for dark mode
  inputBackground: '#1E1E1E',
  modalOverlay: 'rgba(0, 0, 0, 0.85)',
};

interface ThemeContextType {
  theme: Theme;
  isDarkMode: boolean;
  toggleTheme: () => Promise<void>;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@guitar_shop_theme';

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode for musicians
  const [isLoading, setIsLoading] = useState(true);

  // Load theme preference on mount
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      setIsLoading(true);
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme !== null) {
        setIsDarkMode(savedTheme === 'dark');
      }
    } catch (error) {
      console.error('Error loading theme preference:', error);
      // Keep default theme on error
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTheme = async () => {
    try {
      const newMode = !isDarkMode;
      setIsDarkMode(newMode);
      
      // Haptic feedback for theme change
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      // Persist preference
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newMode ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme preference:', error);
      // Theme still changes even if save fails
    }
  };

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};