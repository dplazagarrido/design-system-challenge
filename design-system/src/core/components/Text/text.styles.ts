import { Theme, ThemeColors } from '../../theme/theme.types';
import { TextVariant } from '../../theme/theme.types';

export const getTextStyles = (
  theme: Theme,
  variant: TextVariant,
  color?: keyof ThemeColors,
) => {
  const styles = theme.textVariants[variant];
  const colorKey = (color ?? 'primary') as keyof ThemeColors;

  return {
    fontSize: styles.fontSize,
    lineHeight: styles.lineHeight,
    fontWeight: styles.fontWeight,
    color: theme.colors[colorKey],
  };
};
