import React, { createContext, useContext } from 'react';
import { Theme } from './theme.types';
import { lightTheme } from './theme';

const ThemeContext = createContext<Theme>(lightTheme);

export const ThemeProvider = ({
  theme = lightTheme,
  children,
}: {
  theme?: Theme;
  children: React.ReactNode;
}) => {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
