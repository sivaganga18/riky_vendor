import React from 'react';
import {
  Pressable,
  ViewStyle,
  StyleProp,
  Text,
  ActivityIndicator,
  View,
} from 'react-native';
import { colors } from '../../stylesheet/styles';

let LinearGradient: any | null = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  LinearGradient =
    require('react-native-linear-gradient').default ||
    require('react-native-linear-gradient');
} catch {}

export type ButtonProps = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: any;
  left?: React.ReactNode;
  right?: React.ReactNode;
  variant?: 'primary' | 'outline' | 'gradient';
  gradientColors?: string[];
};

export default function Button({
  title,
  onPress,
  loading,
  disabled,
  style,
  textStyle,
  left,
  right,
  variant = 'primary',
  gradientColors = [colors.purpleAccent, colors.pinkAccent],
}: ButtonProps) {
  const isDisabled = !!disabled || !!loading;
  const commonContent = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      {left}
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' ? colors.textColor : '#FFF'}
        />
      ) : (
        <Text
          style={[
            {
              fontWeight: '700',
              fontSize: 15,
              color: variant === 'outline' ? colors.textColor : '#FFF',
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
      {right}
    </View>
  );

  if (variant === 'outline') {
    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: !!loading }}
        style={({ pressed }) => [
          {
            marginTop: 16,
            borderRadius: 12,
            height: 48,
            justifyContent: 'center' as const,
            opacity: isDisabled ? 0.5 : pressed ? 0.95 : 1,
          },
          style as any,
        ]}
      >
        <View
          style={{
            borderWidth: 1,
            borderColor: '#E5E7EB',
            height: 48,
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 16,
          }}
        >
          {commonContent}
        </View>
      </Pressable>
    );
  }

  if (variant === 'gradient' && LinearGradient) {
    return (
      <Pressable
        onPress={onPress}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: !!loading }}
        style={({ pressed }) => [
          {
            marginTop: 16,
            borderRadius: 12,
            height: 48,
            justifyContent: 'center' as const,
            opacity: isDisabled ? 0.5 : pressed ? 0.95 : 1,
          },
          style as any,
        ]}
      >
        <LinearGradient
          colors={gradientColors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ borderRadius: 12 }}
        >
          <View
            style={{
              height: 48,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {commonContent}
          </View>
        </LinearGradient>
      </Pressable>
    );
  }

  // primary (solid)
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: !!loading }}
      style={({ pressed }) => [
        {
          marginTop: 16,
          borderRadius: 12,
          height: 48,
          justifyContent: 'center' as const,
          opacity: isDisabled ? 0.5 : pressed ? 0.95 : 1,
        },
        style as any,
      ]}
    >
      <View
        style={{
          backgroundColor: colors.primaryColor,
          borderRadius: 12,
          height: 48,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 16,
        }}
      >
        {commonContent}
      </View>
    </Pressable>
  );
}
