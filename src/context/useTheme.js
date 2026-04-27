import { use } from 'react';
import { ThemeContext } from './ThemeContext.js';

export const useTheme = () => {
  const context = use(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};