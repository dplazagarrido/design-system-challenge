import { TextStyle, TextVariant, Theme, ThemeColors } from '../../theme/theme.types';

export interface TextProps {
  variant?: TextVariant;
  color?: keyof ThemeColors;
  children: React.ReactNode;
  fontWeight?: TextStyle['fontWeight'];
}
