import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

declare const palette: {
    primary: string;
    secondary: string;
    tertiary: string;
    black: string;
    white: string;
    background: string;
    success: string;
    warning: string;
    danger: string;
    gray700: string;
    gray600: string;
    gray500: string;
    gray400: string;
    gray300: string;
    gray200: string;
    gray100: string;
    gray50: string;
};
type Palette = typeof palette;
type PaletteColor = keyof Palette;

type TextVariant = 'h1' | 'h2' | 'body' | 'small' | 'label';
interface TextStyle {
    fontSize: number;
    lineHeight: number;
    fontWeight?: '400' | '600' | '700';
}
type ThemeColors = {
    [K in keyof Palette]: string;
};
interface Theme {
    colors: ThemeColors;
    spacing: Record<string, number>;
    borderRadii: Record<string, number>;
    textVariants: Record<TextVariant, TextStyle>;
}

declare const lightTheme: Theme;
declare const darkTheme: Theme;

declare const ThemeProvider: ({ theme, children, }: {
    theme?: Theme;
    children: React.ReactNode;
}) => react_jsx_runtime.JSX.Element;
declare const useTheme: () => Theme;

export { type Palette as P, type TextVariant as T, type TextStyle as a, type ThemeColors as b, type Theme as c, darkTheme as d, ThemeProvider as e, type PaletteColor as f, lightTheme as l, useTheme as u };
