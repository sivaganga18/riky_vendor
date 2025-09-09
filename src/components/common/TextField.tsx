import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { RADIUS } from '../../constants';
import { colors } from '../../stylesheet/styles';

export interface TextFieldProps extends TextInputProps {
  label?: string;
  required?: boolean;
  leftIcon?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  inputStyle?: StyleProp<TextStyle>;
  helperText?: string;
  error?: string | null;
}

export function TextField({
  label,
  required,
  leftIcon,
  containerStyle,
  inputContainerStyle,
  labelStyle,
  inputStyle,
  helperText,
  error,
  placeholderTextColor = colors.secondaryTextColor,
  ...rest
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text style={[styles.label, labelStyle]}>
          {label}
          {required ? <Text style={styles.required}> *</Text> : null}
        </Text>
      ) : null}

      <View
        style={[
          styles.inputContainer,
          focused && { borderColor: colors.primaryColor },
          error && styles.inputContainerError,
          inputContainerStyle,
        ]}
      >
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}
        <TextInput
          style={[styles.input, inputStyle]}
          placeholderTextColor={placeholderTextColor}
          onFocus={e => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          {...rest}
        />
      </View>

      {error ? (
        <Text style={[styles.helperText, styles.errorText]}>{error}</Text>
      ) : helperText ? (
        <Text style={styles.helperText}>{helperText}</Text>
      ) : null}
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
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  inputContainerError: {
    borderColor: '#ED1B23',
  },
  leftIcon: {
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: colors.textColor,
    fontSize: 16,
    padding: 0,
  },
  helperText: {
    marginTop: 4,
    color: colors.secondaryTextColor,
    fontSize: 12,
  },
  errorText: {
    color: '#ED1B23',
  },
});

export default TextField;
