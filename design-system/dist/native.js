"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/native.ts
var native_exports = {};
__export(native_exports, {
  Text: () => Text_default,
  ThemeProvider: () => ThemeProvider,
  darkTheme: () => darkTheme,
  lightTheme: () => lightTheme,
  useTheme: () => useTheme
});
module.exports = __toCommonJS(native_exports);

// src/native/components/Text/Text.tsx
var import_react_native = require("react-native");

// src/core/tokens/palette.ts
var palette = {
  //color primary
  primary: "#004AB0",
  secondary: "#A0C8FF",
  tertiary: "#C0DBFF",
  //neutral
  black: "#000000",
  white: "#ffffff",
  //backgrounds
  background: "#ffffff",
  //alerts
  success: "#22A907",
  warning: "#FAAD14",
  danger: "#FA5555",
  //grayscale
  gray700: "#3C3C3C",
  gray600: "#747474",
  gray500: "#A2A2A2",
  gray400: "#C5C5C5",
  gray300: "#DEDEDE",
  gray200: "#EFEFEF",
  gray100: "#F9F9F9",
  gray50: "#FCFCFC"
};
var palette_default = palette;

// src/core/theme/theme.ts
var lightTheme = {
  colors: {
    primary: palette_default.primary,
    secondary: palette_default.secondary,
    tertiary: palette_default.tertiary,
    background: palette_default.background,
    black: palette_default.black,
    white: palette_default.white,
    danger: palette_default.danger,
    success: palette_default.success,
    warning: palette_default.warning,
    gray700: palette_default.gray700,
    gray600: palette_default.gray600,
    gray500: palette_default.gray500,
    gray400: palette_default.gray400,
    gray300: palette_default.gray300,
    gray200: palette_default.gray200,
    gray100: palette_default.gray100,
    gray50: palette_default.gray50
  },
  spacing: {
    ss: 2 /* ss */,
    xxs: 4 /* xxs */,
    xs: 8 /* xs */,
    s: 12 /* s */,
    m: 16 /* m */,
    l: 24 /* l */,
    xl: 32 /* xl */,
    xxl: 40 /* xxl */
  },
  borderRadii: {
    xxs: 2 /* xxs */,
    xs: 4 /* xs */,
    s: 6 /* s */,
    m: 8 /* m */,
    l: 12 /* l */,
    xl: 16 /* xl */,
    xxl: 24 /* xxl */,
    circle: 999
  },
  textVariants: {
    h1: { fontSize: 32, lineHeight: 40, fontWeight: "700" },
    h2: { fontSize: 24, lineHeight: 32, fontWeight: "700" },
    body: { fontSize: 16, lineHeight: 24, fontWeight: "400" },
    small: { fontSize: 14, lineHeight: 20, fontWeight: "400" },
    label: { fontSize: 12, lineHeight: 16, fontWeight: "600" }
  }
};
var darkTheme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    primary: palette_default.secondary,
    background: palette_default.gray700
  }
};

// src/core/theme/ThemeProvider.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var ThemeContext = (0, import_react.createContext)(lightTheme);
var ThemeProvider = ({
  theme = lightTheme,
  children
}) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, { value: theme, children });
};
var useTheme = () => (0, import_react.useContext)(ThemeContext);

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

// src/native/components/Text/Text.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var Text = ({ variant = "body", color, children, fontWeight }) => {
  const theme = useTheme();
  const coreStyles = getTextStyles(theme, variant, color);
  const style = {
    ...coreStyles,
    fontWeight: fontWeight != null ? fontWeight : coreStyles.fontWeight
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_react_native.Text, { style, children });
};
var Text_default = Text;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Text,
  ThemeProvider,
  darkTheme,
  lightTheme,
  useTheme
});
