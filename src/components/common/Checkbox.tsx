import React from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  Text,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { RADIUS } from '../../constants';
import { GetIcon } from './Icon';
import { colors } from '../../stylesheet/styles';

export type CheckboxProps = {
  checked: boolean;
  onChange?: (next: boolean) => void;
  label?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
};

export default function Checkbox({
  checked,
  onChange,
  label,
  containerStyle,
  labelStyle,
}: CheckboxProps) {
  return (
    <Pressable
      onPress={() => onChange?.(!checked)}
      style={({ pressed }) => [styles.container, containerStyle]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {GetIcon('check|Lucide', colors.white, 12)}
      </View>
      {label ? (
        typeof label === 'string' ? (
          <Text style={[styles.label, labelStyle]}>{label}</Text>
        ) : (
          <View style={{ flexShrink: 1 }}>{label}</View>
        )
      ) : null}
    </Pressable>
  );
}

const SIZE = 18;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  box: {
    width: SIZE,
    height: SIZE,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: RADIUS.sm,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: { backgroundColor: colors.primaryColor, borderColor: colors.primaryColor },
  label: {
    color: colors.textColor,
    fontSize: 14,
  },
});
