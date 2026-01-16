import palette from '../tokens/palette';
import { ThemeSpacingValues, ThemeBorderRadiiValues } from '../tokens/spacing';
import { Theme } from './theme.types';

export const lightTheme: Theme = {
  colors: {
    primary: palette.primary,
    secondary: palette.secondary,
    tertiary: palette.tertiary,
    background: palette.background,
    black: palette.black,
    white: palette.white,
    danger: palette.danger,
    success: palette.success,
    warning: palette.warning,
    gray700: palette.gray700,
    gray600: palette.gray600,
    gray500: palette.gray500,
    gray400: palette.gray400,
    gray300: palette.gray300,
    gray200: palette.gray200,
    gray100: palette.gray100,
    gray50: palette.gray50,
  },

  spacing: {
    ss: ThemeSpacingValues.ss,
    xxs: ThemeSpacingValues.xxs,
    xs: ThemeSpacingValues.xs,
    s: ThemeSpacingValues.s,
    m: ThemeSpacingValues.m,
    l: ThemeSpacingValues.l,
    xl: ThemeSpacingValues.xl,
    xxl: ThemeSpacingValues.xxl,
  },

  borderRadii: {
    xxs: ThemeBorderRadiiValues.xxs,
    xs: ThemeBorderRadiiValues.xs,
    s: ThemeBorderRadiiValues.s,
    m: ThemeBorderRadiiValues.m,
    l: ThemeBorderRadiiValues.l,
    xl: ThemeBorderRadiiValues.xl,
    xxl: ThemeBorderRadiiValues.xxl,
    circle: 999,
  },

  textVariants: {
    h1: { fontSize: 32, lineHeight: 40, fontWeight: '700' },
    h2: { fontSize: 24, lineHeight: 32, fontWeight: '700' },
    body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
    small: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
    label: { fontSize: 12, lineHeight: 16, fontWeight: '600' },
  },
} satisfies Theme;

export const darkTheme: Theme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    primary: palette.secondary,
    background: palette.gray700,
  },
} satisfies Theme;
