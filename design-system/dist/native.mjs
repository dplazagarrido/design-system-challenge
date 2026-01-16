import {
  getTextStyles
} from "./chunk-4AH33ZU6.mjs";
import {
  ThemeProvider,
  darkTheme,
  lightTheme,
  useTheme
} from "./chunk-JVY6ECIG.mjs";

// src/native/components/Text/Text.tsx
import { Text as RNText } from "react-native";
import { jsx } from "react/jsx-runtime";
var Text = ({ variant = "body", color, children, fontWeight }) => {
  const theme = useTheme();
  const coreStyles = getTextStyles(theme, variant, color);
  const style = {
    ...coreStyles,
    fontWeight: fontWeight != null ? fontWeight : coreStyles.fontWeight
  };
  return /* @__PURE__ */ jsx(RNText, { style, children });
};
var Text_default = Text;
export {
  Text_default as Text,
  ThemeProvider,
  darkTheme,
  lightTheme,
  useTheme
};
