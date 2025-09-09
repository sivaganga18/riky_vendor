import { Dimensions, Platform, StyleSheet } from 'react-native';
import { wp } from '../utils/Dimensions';

// Screen metrics
export const { width, height } = Dimensions.get('window');

// Palette
export const colors = {
  black: '#1D2022',
  white: '#ffffff',
  textColor: '#000118',
  backgroundColor: '#F4F7FF',
  secondaryTextColor: '#80828D',
  primaryColor: '#012169',
  secondaryColor: '#C8102E',
  borderColor: '#C1C3C7',
  error: '#ED1B23',
  blue: {
    b1: '#2E304E',
    b2: 'rgba(19, 111, 178, .5)',
    b3: '#1456FD30',
  },
  grey: {
    g1: 'rgba(29, 32, 34, .5)',
    g2: 'rgba(0,0,0,0.2)',
    g3: '#707070',
    g4: '#8D949A',
    g5: '#ACB4BA',
    g6: '#1C1E1D',
  },
  green: {
    g1: '#CBF14E',
    g2: '#529F5A',
  },
  red: {
    r1: '#D32232',
    r2: '#DF7278',
  },
  gradient: {
    gr1: ['#8B5CF6', '#F472B6'],
    homeBg: ['#1C1832', '#0D0B1E'],
    homeheader: ['#1C1832', '#1C1832'],
    cardPurple: ['#8B5CF6', '#6366F1'],
    cardPink: ['#F472B6', '#FB7185'],
  },
  orange: {
    o1: '#FFA500',
  },
  purpleAccent: '#8B5CF6',
  pinkAccent: '#F472B6',
  surface: '#221E3B',
};

// Fonts
export const fonts = {
  light: Platform.OS === 'android' ? 'Gilroy-Thin' : 'Gilroy-Thin',
  regular: Platform.OS === 'android' ? 'Gilroy-Regular' : 'Gilroy-Regular',
  medium: Platform.OS === 'android' ? 'Gilroy-Medium' : 'Gilroy-Medium',
  semibold: Platform.OS === 'android' ? 'Gilroy-SemiBold' : 'Gilroy-SemiBold',
  bold: Platform.OS === 'android' ? 'Gilroy-Bold' : 'Gilroy-Bold',
  black: Platform.OS === 'android' ? 'Gilroy-Black' : 'Gilroy-Black',
};

// Type sizes responsive to screen width
export const fontSizes = {
  h1: { fontSize: width <= 320 ? wp(7.2) : wp(7.2) },
  h2: { fontSize: width <= 320 ? wp(6.1) : wp(6.1) },
  h3: { fontSize: width <= 320 ? wp(5.7) : wp(5.7) },
  h4: { fontSize: width <= 320 ? wp(5.2) : wp(5.2) },
  h5: { fontSize: width <= 320 ? wp(4.7) : wp(4.7) },
  h6: { fontSize: width <= 320 ? wp(4.3) : wp(4.3) },
  h7: { fontSize: width <= 320 ? wp(3.8) : wp(3.8) },
  h8: { fontSize: width <= 320 ? wp(3.3) : wp(3.3) },
  h9: { fontSize: width <= 320 ? wp(2.8) : wp(2.8) },
  h10: { fontSize: width <= 320 ? wp(2.34) : wp(2.34) },
};

// Typography presets
export const typography = {
  light: {
    h1: { fontFamily: fonts.light, ...fontSizes.h1, color: colors.textColor },
    h2: { fontFamily: fonts.light, ...fontSizes.h2, color: colors.textColor },
    h3: { fontFamily: fonts.light, ...fontSizes.h3, color: colors.textColor },
    h4: { fontFamily: fonts.light, ...fontSizes.h4, color: colors.textColor },
    h5: { fontFamily: fonts.light, ...fontSizes.h5, color: colors.textColor },
    h6: { fontFamily: fonts.light, ...fontSizes.h6, color: colors.textColor },
    h7: { fontFamily: fonts.light, ...fontSizes.h7, color: colors.textColor },
    h8: { fontFamily: fonts.light, ...fontSizes.h8, color: colors.textColor },
    h9: { fontFamily: fonts.light, ...fontSizes.h9, color: colors.textColor },
    h10: { fontFamily: fonts.light, ...fontSizes.h10, color: colors.textColor },
  },
  regular: {
    h1: { fontFamily: fonts.regular, ...fontSizes.h1, color: colors.textColor },
    h2: { fontFamily: fonts.regular, ...fontSizes.h2, color: colors.textColor },
    h3: { fontFamily: fonts.regular, ...fontSizes.h3, color: colors.textColor },
    h4: { fontFamily: fonts.regular, ...fontSizes.h4, color: colors.textColor },
    h5: { fontFamily: fonts.regular, ...fontSizes.h5, color: colors.textColor },
    h6: { fontFamily: fonts.regular, ...fontSizes.h6, color: colors.textColor },
    h7: { fontFamily: fonts.regular, ...fontSizes.h7, color: colors.textColor },
    h8: { fontFamily: fonts.regular, ...fontSizes.h8, color: colors.textColor },
    h9: { fontFamily: fonts.regular, ...fontSizes.h9, color: colors.textColor },
    h10: { fontFamily: fonts.regular, ...fontSizes.h10, color: colors.textColor },
  },
  medium: {
    h1: { fontFamily: fonts.medium, ...fontSizes.h1, color: colors.textColor },
    h2: { fontFamily: fonts.medium, ...fontSizes.h2, color: colors.textColor },
    h3: { fontFamily: fonts.medium, ...fontSizes.h3, color: colors.textColor },
    h4: { fontFamily: fonts.medium, ...fontSizes.h4, color: colors.textColor },
    h5: { fontFamily: fonts.medium, ...fontSizes.h5, color: colors.textColor },
    h6: { fontFamily: fonts.medium, ...fontSizes.h6, color: colors.textColor },
    h7: { fontFamily: fonts.medium, ...fontSizes.h7, color: colors.textColor },
    h8: { fontFamily: fonts.medium, ...fontSizes.h8, color: colors.textColor },
    h9: { fontFamily: fonts.medium, ...fontSizes.h9, color: colors.textColor },
    h10: { fontFamily: fonts.medium, ...fontSizes.h10, color: colors.textColor },
  },
  semibold: {
    h1: { fontFamily: fonts.semibold, ...fontSizes.h1, color: colors.textColor },
    h2: { fontFamily: fonts.semibold, ...fontSizes.h2, color: colors.textColor },
    h3: { fontFamily: fonts.semibold, ...fontSizes.h3, color: colors.textColor },
    h4: { fontFamily: fonts.semibold, ...fontSizes.h4, color: colors.textColor },
    h5: { fontFamily: fonts.semibold, ...fontSizes.h5, color: colors.textColor },
    h6: { fontFamily: fonts.semibold, ...fontSizes.h6, color: colors.textColor },
    h7: { fontFamily: fonts.semibold, ...fontSizes.h7, color: colors.textColor },
    h8: { fontFamily: fonts.semibold, ...fontSizes.h8, color: colors.textColor, fontWeight: 700 as any },
    h9: { fontFamily: fonts.semibold, ...fontSizes.h9, color: colors.textColor },
    h10: { fontFamily: fonts.semibold, ...fontSizes.h10, color: colors.textColor },
  },
  bold: {
    h1: { fontFamily: fonts.bold, ...fontSizes.h1, color: colors.textColor },
    h2: { fontFamily: fonts.bold, ...fontSizes.h2, color: colors.textColor },
    h3: { fontFamily: fonts.bold, ...fontSizes.h3, color: colors.textColor },
    h4: { fontFamily: fonts.bold, ...fontSizes.h4, color: colors.textColor },
    h5: { fontFamily: fonts.bold, ...fontSizes.h5, color: colors.textColor },
    h6: { fontFamily: fonts.bold, ...fontSizes.h6, color: colors.textColor },
    h7: { fontFamily: fonts.bold, ...fontSizes.h7, color: colors.textColor },
    h8: { fontFamily: fonts.bold, ...fontSizes.h8, color: colors.textColor, fontWeight: 700 as any },
    h9: { fontFamily: fonts.bold, ...fontSizes.h9, color: colors.textColor },
    h10: { fontFamily: fonts.bold, ...fontSizes.h10, color: colors.textColor },
  },
  black: {
    h1: { fontFamily: fonts.black, ...fontSizes.h1, color: colors.textColor },
    h2: { fontFamily: fonts.black, ...fontSizes.h2, color: colors.textColor },
    h3: { fontFamily: fonts.black, ...fontSizes.h3, color: colors.textColor },
    h4: { fontFamily: fonts.black, ...fontSizes.h4, color: colors.textColor },
    h5: { fontFamily: fonts.black, ...fontSizes.h5, color: colors.textColor },
    h6: { fontFamily: fonts.black, ...fontSizes.h6, color: colors.textColor },
    h7: { fontFamily: fonts.black, ...fontSizes.h7, color: colors.textColor },
    h8: { fontFamily: fonts.black, ...fontSizes.h8, color: colors.textColor },
    h9: { fontFamily: fonts.black, ...fontSizes.h9, color: colors.textColor },
    h10: { fontFamily: fonts.black, ...fontSizes.h10, color: colors.textColor },
  },
};

// Spacing helpers using responsive units
export const Custompadding = {
  paddingXXLarge: { padding: wp('7.5') },
  paddingTopBottomXXLarge: { paddingTop: wp('7.5'), paddingBottom: wp('7.5') },
  paddingLeftRightXXLarge: { paddingLeft: wp('7.5'), paddingRight: wp('7.5') },
  paddingTopXXLarge: { paddingTop: wp('7.5') },
  paddingBottomXXLarge: { paddingBottom: wp('7.5') },
  paddingLeftXXLarge: { paddingLeft: wp('7.5') },
  paddingRightXXLarge: { paddingRight: wp('7.5') },

  paddingXLarge: { padding: wp('5.7') },
  paddingTopBottomXLarge: { paddingTop: wp('5.7'), paddingBottom: wp('5.7') },
  paddingLeftRightXLarge: { paddingLeft: wp('5.7'), paddingRight: wp('5.7') },
  paddingTopXLarge: { paddingTop: wp('5.7') },
  paddingBottomXLarge: { paddingBottom: wp('5.7') },
  paddingLeftXLarge: { paddingLeft: wp('5.7') },
  paddingRightXLarge: { paddingRight: wp('5.7') },

  paddingLarge: { padding: wp('4.67') },
  paddingTopBottomLarge: { paddingTop: wp('4.67'), paddingBottom: wp('4.67') },
  paddingLeftRightLarge: { paddingLeft: wp('4.67'), paddingRight: wp('4.67') },
  paddingBottomLarge: { paddingBottom: wp('4.67') },
  paddingRightLarge: { paddingRight: wp('4.67') },
  paddingLeftLarge: { paddingLeft: wp('4.67') },
  paddingTopLarge: { paddingTop: wp('4.67') },

  paddingRegular: { padding: wp('3.8') },
  paddingLeftRightRegular: { paddingLeft: wp('3.8'), paddingRight: wp('3.8') },
  paddingTopBottomRegular: { paddingTop: wp('3.8'), paddingBottom: wp('3.8') },
  paddingTopRegular: { paddingTop: wp('3.8') },
  paddingBottomRegular: { paddingBottom: wp('3.8') },
  paddingLeftRegular: { paddingLeft: wp('3.8') },
  paddingRightRegular: { paddingRight: wp('3.8') },

  paddingSmall: { padding: wp('2.34') },
  paddingLeftRightSmall: { paddingLeft: wp('2.34'), paddingRight: wp('2.34') },
  paddingTopBottomSmall: { paddingTop: wp('2.34'), paddingBottom: wp('2.34') },
  paddingTopSmall: { paddingTop: wp('2.34') },
  paddingBottomSmall: { paddingBottom: wp('2.34') },
  paddingLeftSmall: { paddingLeft: wp('2.34') },
  paddingRightSmall: { paddingRight: wp('2.34') },

  paddingXSmall: { padding: wp('1') },
  paddingLeftRightXSmall: { paddingLeft: wp('1'), paddingRight: wp('1') },
  paddingTopBottomXSmall: { paddingTop: wp('1'), paddingBottom: wp('1') },
  paddingTopXSmall: { paddingTop: wp('1') },
  paddingBottomXSmall: { paddingBottom: wp('1') },
  paddingLeftXSmall: { paddingLeft: wp('1') },
  paddingRightXSmall: { paddingRight: wp('1') },
};

// Global app styles commonly used across screens
export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
    padding: wp('4.67'), // ~20
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: colors.textColor,
    fontSize: 16,
  },
});

export default globalStyles;
