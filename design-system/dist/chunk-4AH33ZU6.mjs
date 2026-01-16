// src/core/components/Text/text.styles.ts
var getTextStyles = (theme, variant, color) => {
  const styles = theme.textVariants[variant];
  const colorKey = color != null ? color : "primary";
  return {
    fontSize: styles.fontSize,
    lineHeight: styles.lineHeight,
    fontWeight: styles.fontWeight,
    color: theme.colors[colorKey]
  };
};

export {
  getTextStyles
};
