import React from 'react';
import { Pressable, Text, ViewStyle, StyleProp } from 'react-native';
import { useI18n } from '../../i18n';
import { colors } from '../../stylesheet/styles';

type Props = {
  style?: StyleProp<ViewStyle>;
};

export default function LanguageSwitcher({ style }: Props) {
  const { locale, setLocale } = useI18n();
  const next = locale === 'en' ? 'zh' : 'en';
  const label = locale === 'en' ? '中文' : 'EN';
  return (
    <Pressable onPress={() => setLocale(next)} style={style} accessibilityRole="button">
      <Text style={{ color: colors.primaryColor, fontWeight: '600' }}>{label}</Text>
    </Pressable>
  );
}
