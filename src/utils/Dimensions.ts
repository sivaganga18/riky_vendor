import { Dimensions, PixelRatio } from 'react-native';

// Convert width percentage to device pixels
export function wp(widthPercent: number | string): number {
  const screenWidth = Dimensions.get('window').width;
  const percent = typeof widthPercent === 'number' ? widthPercent : parseFloat(widthPercent);
  const px = (screenWidth * percent) / 100;
  return PixelRatio.roundToNearestPixel(px);
}

// Convert height percentage to device pixels
export function hp(heightPercent: number | string): number {
  const screenHeight = Dimensions.get('window').height;
  const percent = typeof heightPercent === 'number' ? heightPercent : parseFloat(heightPercent);
  const px = (screenHeight * percent) / 100;
  return PixelRatio.roundToNearestPixel(px);
}

export default { wp, hp };
