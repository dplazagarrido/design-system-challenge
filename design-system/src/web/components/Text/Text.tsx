import React from 'react';
import { useTheme } from '../../../core/theme';
import { getTextStyles, TextProps } from '../../../core/components/Text';

const Text: React.FC<TextProps> = ({ variant = 'body', color, children, fontWeight  }) => {
  const theme = useTheme();
  const coreStyles = getTextStyles(theme, variant, color);

  const style = {
  ...coreStyles,
  fontSize: `${coreStyles.fontSize}px`,
  lineHeight: `${coreStyles.lineHeight}px`,
  fontWeight: fontWeight ?? coreStyles.fontWeight,
}

  return <span style={style}>{children}</span>;
};

export default Text;
