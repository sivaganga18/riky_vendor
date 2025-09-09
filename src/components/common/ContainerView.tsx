/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomStatusBar from './CustomStatusBar';
import { colors } from '../../stylesheet/styles';
import { hp, wp } from '../../utils/Dimensions';

export type ContainerViewProps = {
  children: React.ReactNode;
  barColor?: string;
  noStatus?: boolean;
  bottomColor?: string;
};

export default function ContainerView({
  children,
  barColor,
  noStatus,
  bottomColor,
}: ContainerViewProps) {
  const bg = barColor ?? colors.white;

  return (
    <View style={{ flex: 1 }}>
      {!noStatus ? (
        <View style={{ flex: 1 }}>
          {Platform.OS === 'android' ? (
            <View style={{ flex: 1, backgroundColor: bg }}>
              <CustomStatusBar lightStatus backgroundColor={bg} />
              {children}
            </View>
          ) : (
            <SafeAreaView edges={['left', 'right', 'bottom']} style={{ flex: 1 }}>
              <View
                style={{
                  position: 'absolute',
                  width: wp(100),
                  height: hp(6),
                  backgroundColor: bg,
                  zIndex: 999,
                }}
              >
                <StatusBar barStyle={'dark-content'} backgroundColor={bg} />
              </View>
              {children}
            </SafeAreaView>
          )}

          {bottomColor && Platform.OS === 'ios' ? (
            <View
              style={{
                width: wp(100),
                position: 'absolute',
                bottom: 0,
                height: wp(10),
                backgroundColor: bottomColor,
              }}
            />
          ) : (
            <View />
          )}
        </View>
      ) : (
        <View style={{ flex: 1 }}>{children}</View>
      )}
    </View>
  );
}
