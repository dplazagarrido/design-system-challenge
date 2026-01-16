import React from 'react';
import { Text as RNText } from 'react-native';
import { useTheme } from '../../../core/theme';
import { getTextStyles, TextProps } from '../../../core/components/Text';

const Text: React.FC<TextProps> = ({ variant = 'body', color, children, fontWeight }) => {
  const theme = useTheme();
 const coreStyles = getTextStyles(theme, variant, color);

  const style = {
  ...coreStyles,
  fontWeight: fontWeight ?? coreStyles.fontWeight,
}

  return <RNText style={style}>{children}</RNText>;
};

export default Text;
