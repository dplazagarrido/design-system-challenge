import palette, { PaletteColor } from '../../tokens/palette';
import { Theme, ThemeColors } from '../theme.types';

export const resolveColor = (theme: Theme, color: keyof ThemeColors) => {
  if (color in theme.colors) {
    const semantic = theme.colors[color as keyof typeof theme.colors];
    return palette[semantic as PaletteColor];
  }

  return palette[color as PaletteColor];
};
