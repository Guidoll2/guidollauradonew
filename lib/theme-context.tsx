'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

interface ThemeContextType {
  isLightMode: boolean;
  setIsLightMode: (value: boolean) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children, initialLightMode = true }: { children: ReactNode; initialLightMode?: boolean }) {
  const [isLightMode, setIsLightMode] = useState(initialLightMode);

  const toggleTheme = () => setIsLightMode(!isLightMode);

  return (
    <ThemeContext.Provider value={{ isLightMode, setIsLightMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
