import React from 'react';
import { Pressable, ViewStyle, StyleProp, Text, ActivityIndicator } from 'react-native';
import { colors } from '../../stylesheet/styles';

export type ButtonProps = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: any;
  left?: React.ReactNode;
  right?: React.ReactNode;
};

export default function Button({ title, onPress, loading, disabled, style, textStyle, left, right }: ButtonProps) {
  const isDisabled = !!disabled || !!loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: !!loading }}
      style={({ pressed }) => [
        {
          marginTop: 16,
          backgroundColor: colors.primaryColor,
          borderRadius: 12,
          height: 48,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 8,
          opacity: isDisabled ? 0.5 : pressed ? 0.95 : 1,
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 2 },
          elevation: 2,
        },
        style,
      ]}
    >
      {left}
      {loading ? (
        <ActivityIndicator color="#FFF" />
      ) : (
        <Text style={[{ color: '#FFF', fontWeight: '700', fontSize: 15 }, textStyle]}>{title}</Text>
      )}
      {right}
    </Pressable>
  );
}

