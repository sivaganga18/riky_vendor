import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
  FlatList,
} from 'react-native';
import { RADIUS } from '../../constants';
import { colors } from '../../stylesheet/styles';
import { GetIcon } from './Icon';

export type DropdownItem = {
  label: string;
  value: string;
  description?: string;
  icon?: React.ReactNode;
};

export type DropdownProps = {
  label?: string;
  required?: boolean;
  placeholder?: string;
  value?: string;
  onChange: (value: string) => void;
  items: DropdownItem[];
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  textStyle?: StyleProp<TextStyle>;
  error?: string | null;
  helperText?: string;
  leftIcon?: React.ReactNode;
};

export default function Dropdown({
  label,
  required,
  placeholder,
  value,
  onChange,
  items,
  containerStyle,
  inputContainerStyle,
  labelStyle,
  textStyle,
  error,
  helperText,
  leftIcon,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const selected = useMemo(
    () => items.find(i => i.value === value),
    [items, value],
  );

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text style={[styles.label, labelStyle]}>
          {label}
          {required ? <Text style={styles.required}> *</Text> : null}
        </Text>
      ) : null}

      <Pressable
        onPress={() => setOpen(true)}
        style={({ pressed }) => [
          styles.inputContainer,
          error && styles.inputContainerError,
          pressed && { opacity: 0.95 },
          inputContainerStyle,
        ]}
        accessibilityRole="button"
      >
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}
        <Text
          numberOfLines={1}
          style={[styles.valueText, !selected && styles.placeholder, textStyle]}
        >
          {selected ? selected.label : placeholder}
        </Text>
        <View style={styles.rightIcon}>
          {GetIcon('chevron-down|Lucide', colors.secondaryTextColor, 18)}
        </View>
      </Pressable>

      {error ? (
        <Text style={[styles.helperText, styles.errorText]}>{error}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.menu}>
            <FlatList
              data={items}
              keyExtractor={i => i.value}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => {
                    onChange(item.value);
                    setOpen(false);
                  }}
                  style={({ pressed }) => [
                    styles.item,
                    item.value === value && styles.itemSelected,
                    pressed && { opacity: 0.95 },
                  ]}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    {item.icon ? item.icon : null}
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemLabel}>{item.label}</Text>
                      {item.description ? (
                        <Text style={styles.itemDesc}>{item.description}</Text>
                      ) : null}
                    </View>
                  </View>
                </Pressable>
              )}
              ItemSeparatorComponent={() => (
                <View style={{ height: 1, backgroundColor: '#EEF2F6' }} />
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    color: colors.textColor,
    marginBottom: 8,
    fontSize: 14,
    fontWeight: '600',
  },
  required: {
    color: '#ED1B23',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: colors.white,
    borderRadius: RADIUS.md,
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  inputContainerError: {
    borderColor: '#ED1B23',
  },
  leftIcon: {
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  valueText: {
    flex: 1,
    color: colors.textColor,
    fontSize: 16,
  },
  rightIcon: { marginLeft: 8 },
  placeholder: {
    color: colors.secondaryTextColor,
  },
  helperText: {
    marginTop: 4,
    color: colors.secondaryTextColor,
    fontSize: 12,
  },
  errorText: {
    color: '#ED1B23',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    padding: 24,
  },
  menu: {
    backgroundColor: colors.white,
    borderRadius: RADIUS.lg,
    maxHeight: '60%',
    overflow: 'hidden',
  },
  item: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  itemSelected: {
    backgroundColor: '#F1F5F9',
  },
  itemLabel: {
    color: colors.textColor,
    fontSize: 16,
    fontWeight: '700',
  },
  itemDesc: {
    color: colors.secondaryTextColor,
    marginTop: 2,
  },
});
