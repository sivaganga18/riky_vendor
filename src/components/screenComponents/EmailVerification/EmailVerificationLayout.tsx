import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { colors } from '../../../stylesheet/styles';
import { wp } from '../../../utils/Dimensions';
import { OtpInput } from 'react-native-otp-entry';
import LinearGradient from 'react-native-linear-gradient';
import { Button, GetIcon } from '../../common';

function formatMMSS(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(1, '0')}:${String(s).padStart(2, '0')}`;
}

export type EmailVerificationLayoutProps = {
  email: string;
  code: string;
  onChangeCode: (t: string) => void;
  secondsRemaining: number;
  canResend: boolean;
  onResend: () => void;
  canVerify: boolean;
  loading: boolean;
  onVerify: () => void;
  error?: string | null;
  onBack: () => void;
};

export default function EmailVerificationLayout({
  email,
  code,
  onChangeCode,
  secondsRemaining,
  canResend,
  onResend,
  canVerify,
  loading,
  onVerify,
  error,
  onBack,
}: EmailVerificationLayoutProps) {
  return (
    <ScrollView
      contentContainerStyle={styles.wrapper}
      keyboardShouldPersistTaps="handled"
    >
      <View>
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel="Back"
          style={{
            marginBottom: 12,
            alignSelf: 'flex-start',
            width: 35,
            height: 35,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: '#E5E7EB',
            backgroundColor: colors.white,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {GetIcon('chevron-left|lucide', colors.textColor, 22)}
        </Pressable>
        <Text style={styles.title}>Email Verification</Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit verification code to {email}
        </Text>

        <View
          accessible
          accessibilityLabel="One time code input"
          style={{ marginTop: 12 }}
        >
          <OtpInput
            numberOfDigits={6}
            focusColor={colors.primaryColor}
            onTextChange={(t: string) => onChangeCode(String(t))}
            textInputProps={{
              keyboardType: 'number-pad',
              returnKeyType: 'done',
            }}
            theme={{
              pinCodeTextStyle: {
                fontWeight: '500',
                fontSize: 20,
                color: colors.textColor,
              },
              pinCodeContainerStyle: {
                width: 45,
                height: 45,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#E5E7EB',
                backgroundColor: colors.white,
              },
            }}
          />
        </View>

        {error ? (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        ) : null}

        {canResend ? (
          <Text style={styles.resendRow}>
            <Text style={{ color: colors.secondaryTextColor }}>
              You didn't receive any code?{' '}
            </Text>
            <Text
              onPress={onResend}
              style={{ color: colors.secondaryColor, fontWeight: '600' }}
            >
              Resend code
            </Text>
          </Text>
        ) : (
          <Text style={styles.countdown}>
            Code expires in {formatMMSS(secondsRemaining)}
          </Text>
        )}

        <View style={{ height: 12 }} />

        <Button
          title={loading ? 'Verifying…' : 'Verify & Complete Registration'}
          onPress={onVerify}
          disabled={!canVerify}
          loading={loading}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    alignItems: 'center',
    // justifyContent: 'center',
    paddingTop: wp(15),
    padding: 24,
  },
  card: {
    width: '90%',
    maxWidth: 420,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F1F5F9',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  iconText: { fontSize: 28 },
  title: {
    fontSize: 20,
    fontWeight: '600',
    // textAlign: 'center',
    color: colors.textColor,
  },
  subtitle: {
    // textAlign: 'center',
    color: colors.secondaryTextColor,
    marginTop: 6,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textColor,
    marginTop: 8,
  },
  body: { color: colors.secondaryTextColor, marginTop: 4 },
  helper: {
    color: colors.secondaryTextColor,
    marginTop: wp(2),
    textAlign: 'center',
  },
  error: { color: '#ED1B23', marginTop: 8 },
  countdown: {
    color: colors.secondaryTextColor,
    textAlign: 'center',
    marginTop: 12,
  },
  resendRow: {
    textAlign: 'center',
    marginTop: 12,
  },
  outlinedBtn: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlinedBtnText: { color: colors.textColor, fontWeight: '600' },
  primaryBtnGradient: { borderRadius: 12 },
  primaryBtn: { height: 48, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
});
