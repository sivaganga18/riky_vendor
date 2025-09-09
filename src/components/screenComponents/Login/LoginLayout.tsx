import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { colors } from '../../../stylesheet/styles';
import LoginForm, { LoginFormProps } from './LoginForm';
import { wp } from '../../../utils/Dimensions';

type Props = {
  title?: string;
  subtitle?: string;
} & LoginFormProps;

export default function LoginLayout({
  title = 'Welcome Back',
  subtitle = 'Sign in to continue',
  ...formProps
}: Props) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid
        extraScrollHeight={24}
      >
        <Image
          source={require('../../../assets/images/logo.png')}
          style={styles.logo}
        />
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <LoginForm {...formProps} />
      </KeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingTop: wp(20),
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
  },
  subtitle: {
    textAlign: 'center',
    color: colors.secondaryTextColor,
    marginTop: 8,
    marginBottom: 16,
  },
});
