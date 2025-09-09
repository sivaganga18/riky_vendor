import React from 'react';
import { View, Platform, StatusBar, StatusBarStyle } from 'react-native';
import { getStatusBarHeight } from '../../utils/StatusBar';
import { colors } from '../../stylesheet/styles';

export type CustomStatusBarProps = {
  backgroundColor?: string;
  lightStatus?: boolean;
};

export default function CustomStatusBar({
  backgroundColor,
  lightStatus,
}: CustomStatusBarProps) {
  const statusBarHeight = getStatusBarHeight();
  const barStyle: StatusBarStyle = lightStatus ? 'light-content' : 'dark-content';
  const bg = backgroundColor ?? colors.white;

  if (Platform.OS === 'ios') {
    return (
      <View style={{ height: statusBarHeight, backgroundColor: bg, zIndex: 999999 }}>
        <StatusBar barStyle={barStyle} translucent />
      </View>
    );
  }

  return (
    <View style={{ height: statusBarHeight, backgroundColor: bg, zIndex: 999999 }}>
      <StatusBar barStyle={barStyle} translucent backgroundColor="transparent" />
    </View>
  );
}
