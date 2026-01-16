import type { Palette, PaletteColor } from '../tokens/palette';

export type TextVariant = 'h1' | 'h2' | 'body' | 'small' | 'label';

export interface TextStyle {
  fontSize: number;
  lineHeight: number;
  fontWeight?: '400' | '600' | '700';
}

export type ThemeColors = {
  [K in keyof Palette]: string;
};
export interface Theme {
  colors: ThemeColors;
  spacing: Record<string, number>;
  borderRadii: Record<string, number>;
  textVariants: Record<TextVariant, TextStyle>;
}
