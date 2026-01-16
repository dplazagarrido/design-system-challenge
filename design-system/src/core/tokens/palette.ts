const palette = {
  //color primary
  primary: '#004AB0',
  secondary: '#A0C8FF',
  tertiary: '#C0DBFF',

  //neutral
  black: '#000000',
  white: '#ffffff',

  //backgrounds
  background: '#ffffff',

  //alerts
  success: '#22A907',
  warning: '#FAAD14',
  danger: '#FA5555',

  //grayscale
  gray700: '#3C3C3C',
  gray600: '#747474',
  gray500: '#A2A2A2',
  gray400: '#C5C5C5',
  gray300: '#DEDEDE',
  gray200: '#EFEFEF',
  gray100: '#F9F9F9',
  gray50: '#FCFCFC',
};

export type Palette = typeof palette;
export type PaletteColor = keyof Palette;

export default palette;
