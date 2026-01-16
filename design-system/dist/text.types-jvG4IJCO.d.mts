import { T as TextVariant, b as ThemeColors, a as TextStyle } from './ThemeProvider-BSx_Ickd.mjs';

interface TextProps {
    variant?: TextVariant;
    color?: keyof ThemeColors;
    children: React.ReactNode;
    fontWeight?: TextStyle['fontWeight'];
}

export type { TextProps as T };
