import { useState,  useEffect } from 'react';
import { ThemeContext } from './ThemeContext.js';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Check if user previously saved a theme preference
    return localStorage.getItem('theme') || 'light';
  });

  const cycleTheme = () => {
    setTheme(prev => {
      if (prev === 'light') return 'dark';
      if (prev === 'dark') return 'gameboy';
      return 'light'; // Cycles back to light
    });
  };

  // Apply CSS classes to the <body> so the whole page changes color
  useEffect(() => {
    localStorage.setItem('theme', theme);

    const colors = {
      light: { bg: '#ffffff', text: '#000000' },
      dark: { bg: '#1a1a1a', text: '#ffffff' },
      gameboy: { bg: '#8bac0f', text: '#0f380f' } // Classic DMG colors
    };

    document.body.style.backgroundColor = colors[theme].bg;
    document.body.style.color = colors[theme].text;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// 3. Create a Custom Hook (The "Radio Receiver")
//export const useTheme = () => useContext(ThemeContext);