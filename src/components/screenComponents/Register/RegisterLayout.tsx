import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { colors } from '../../../stylesheet/styles';
import { useI18n } from '../../../i18n';
import LanguageSwitcher from '../../common/LanguageSwitcher';
import RegisterForm, { RegisterFormProps } from './RegisterForm';
import { wp } from '../../../utils/Dimensions';

type Props = {
  title?: string;
  subtitle?: string;
} & Pick<
  RegisterFormProps,
  'values' | 'errors' | 'onChange' | 'onSubmit' | 'submitting'
>;

export default function RegisterLayout({
  title,
  subtitle,
  ...formProps
}: Props) {
  const { t } = useI18n();
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid
        extraScrollHeight={24}
      >
        {/* <LanguageSwitcher style={{ alignSelf: 'flex-end' }} /> */}
        <Image
          source={require('../../../assets/images/logo.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>{title ?? t('register.title')}</Text>
        <Text style={styles.subtitle}>
          {subtitle ?? t('register.subtitle')}
        </Text>
        <View style={styles.badgesRow}>
          <Text style={styles.badge}>⚡ {t('register.badges.quick')}</Text>
          <Text style={styles.badge}>🌐 {t('register.badges.global')}</Text>
          <Text style={styles.badge}>🤖 {t('register.badges.ai')}</Text>
        </View>
        <RegisterForm {...formProps} />
      </KeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingTop: wp(15),
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textColor,
    textAlign: 'center',
  },
  logo: {
    width: 150,
    height: 100,
    alignSelf: 'center',
    resizeMode: 'contain',
    // backgroundColor: 'red',
  },
  subtitle: {
    textAlign: 'center',
    color: colors.secondaryTextColor,
    marginTop: 8,
    marginBottom: 12,
  },
  badgesRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 24,
  },
  badge: {
    color: colors.secondaryTextColor,
    fontSize: 12,
  },
});
