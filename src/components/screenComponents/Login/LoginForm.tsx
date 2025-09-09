import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { TextField, GetIcon, Button } from '../../common';
import { colors } from '../../../stylesheet/styles';
import { useNavigation } from '@react-navigation/native';

export type LoginFormValues = {
  email: string;
  password: string;
  remember: boolean;
};

export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

export type LoginFormProps = {
  values: LoginFormValues;
  errors: LoginFormErrors;
  onChange: <K extends keyof LoginFormValues>(
    key: K,
    value: LoginFormValues[K],
  ) => void;
  onSubmit: () => void;
  submitting?: boolean;
};

export default function LoginForm({
  values,
  errors,
  onChange,
  onSubmit,
  submitting,
}: LoginFormProps) {
  const hasValues =
    values.email.trim().length > 0 && values.password.trim().length > 0;
  const noErrors = !errors.email && !errors.password;
  const canSubmit = hasValues && noErrors;
  const navigation = useNavigation<any>();
  return (
    <View>
      <TextField
        label="Email"
        required
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={values.email}
        onChangeText={t => onChange('email', t)}
        error={errors.email}
        leftIcon={GetIcon('mail|lucide', colors.secondaryTextColor, 18)}
      />

      <TextField
        label="Password"
        required
        placeholder="Password"
        secureTextEntry
        value={values.password}
        onChangeText={t => onChange('password', t)}
        error={errors.password}
        leftIcon={GetIcon('lock|lucide', colors.secondaryTextColor, 18)}
      />

      <Button
        title={submitting ? 'Signing in…' : 'Sign In'}
        onPress={onSubmit}
        loading={submitting}
        disabled={!canSubmit}
      />

      <Text style={styles.footerText}>
        <Text style={{ color: colors.secondaryTextColor }}>
          Don’t have an account?{' '}
        </Text>
        <Text
          onPress={() =>
            navigation.reset({ index: 0, routes: [{ name: 'Register' }] })
          }
          style={{ color: colors.secondaryColor, fontWeight: '600' }}
        >
          Create one
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footerText: {
    textAlign: 'center',
    marginTop: 16,
  },
});
