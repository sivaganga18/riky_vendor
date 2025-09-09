import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { TextField, Dropdown, Icon, GetIcon, ModalWebView } from '../../common';
import Checkbox from '../../common/Checkbox';
import { colors, Custompadding } from '../../../stylesheet/styles';
import { useI18n } from '../../../i18n';

export type RegisterFormValues = {
  location: string;
  companyName: string;
  contactPerson: string;
  email: string;
  password: string;
  mobile: string;
  preferredLanguage?: string;
  agree: boolean;
};

export type RegisterFormErrors = Partial<
  Record<keyof RegisterFormValues, string>
>;

export type RegisterFormProps = {
  values: RegisterFormValues;
  errors: RegisterFormErrors;
  onChange: <K extends keyof RegisterFormValues>(
    key: K,
    value: RegisterFormValues[K],
  ) => void;
  onSubmit: () => void;
  submitting?: boolean;
};

export default function RegisterForm({
  values,
  errors,
  onChange,
  onSubmit,
  submitting,
}: RegisterFormProps) {
  const { t, setLocale } = useI18n();
  const [webOpen, setWebOpen] = React.useState<null | { url: string; title: string }>(null);
  const openWeb = (url: string, title: string) => setWebOpen({ url, title });
  const closeWeb = () => setWebOpen(null);

  const isNonEmpty = (s?: string) => typeof s === 'string' && s.trim().length > 0;
  const requiresPrefLang = values.location === 'cn';
  const canSubmit =
    isNonEmpty(values.location) &&
    isNonEmpty(values.companyName) &&
    isNonEmpty(values.contactPerson) &&
    isNonEmpty(values.email) &&
    isNonEmpty(values.password) &&
    isNonEmpty(values.mobile) &&
    (!requiresPrefLang || isNonEmpty(values.preferredLanguage)) &&
    values.agree === true;
  return (
    <View>
      <Text style={styles.sectionTitle}>{t('form.sectionTitle')}</Text>
      <Text style={styles.sectionSub}>{t('form.sectionSub')}</Text>

      <Dropdown
        label={t('form.locationLabel')}
        required
        placeholder={t('form.locationPlaceholder')}
        value={values.location}
        onChange={v => onChange('location', v)}
        error={errors.location}
        items={[
          {
            label: `🇬🇧 ${t('form.locations.uk')}`,
            value: 'uk',
            description: t('form.locationDesc.uk'),
          },
          {
            label: `🇨🇳 ${t('form.locations.cn')}`,
            value: 'cn',
            description: t('form.locationDesc.cn'),
          },
        ]}
      />

      {values.location === 'cn' ? (
        <View style={styles.noticeCard}>
          <View style={styles.badgeRow}>
            <Text style={styles.noticeBadge}>🌐 {t('form.cnNotice')}</Text>
          </View>
          <Text style={[styles.sectionTitle, { marginTop: 0 }]}>
            {t('form.prefLang')}
          </Text>
          <Dropdown
            placeholder={t('form.prefLangPh')}
            value={values.preferredLanguage}
            onChange={v => {
              onChange('preferredLanguage', v);
              if (v === 'en' || v === 'zh') setLocale(v);
            }}
            items={[
              { label: '🌐 English', value: 'en' },
              { label: '🇨🇳 中文 (Chinese)', value: 'zh' },
            ]}
            error={errors.preferredLanguage as any}
          />
        </View>
      ) : null}

      <TextField
        label={t('form.companyName')}
        required
        placeholder={t('form.companyNamePh')}
        value={values.companyName}
        onChangeText={t => onChange('companyName', t)}
        error={errors.companyName}
        leftIcon={GetIcon('building|lucide', colors.secondaryTextColor, 18)}
      />

      <TextField
        label={t('form.contactPerson')}
        required
        placeholder={t('form.contactPersonPh')}
        value={values.contactPerson}
        onChangeText={t => onChange('contactPerson', t)}
        error={errors.contactPerson}
        leftIcon={GetIcon('user|lucide', colors.secondaryTextColor, 18)}
      />

      <TextField
        label={t('form.email')}
        required
        placeholder={t('form.emailPh')}
        keyboardType="email-address"
        autoCapitalize="none"
        value={values.email}
        onChangeText={t => onChange('email', t)}
        error={errors.email}
        helperText={t('form.emailHelper')}
        leftIcon={GetIcon('mail|lucide', colors.secondaryTextColor, 18)}
      />

      <TextField
        label={t('form.password')}
        required
        placeholder={t('form.passwordPh')}
        secureTextEntry
        value={values.password}
        onChangeText={t => onChange('password', t)}
        error={errors.password}
        leftIcon={GetIcon('lock|lucide', colors.secondaryTextColor, 18)}
      />

      <TextField
        label={t('form.mobile')}
        required
        placeholder={t('form.mobilePh')}
        keyboardType="phone-pad"
        value={values.mobile}
        onChangeText={t => onChange('mobile', t)}
        error={errors.mobile}
        leftIcon={GetIcon('phone|lucide', colors.secondaryTextColor, 18)}
      />

      <View style={{ marginTop: 8 }}>
        <Checkbox
          checked={values.agree}
          onChange={v => onChange('agree', v)}
          label={
            <Text style={{ color: colors.textColor, fontSize: 12, lineHeight: 16 }}>
              {t('form.agreePrefix')}{' '}
              <Text onPress={() => openWeb('https://example.com/terms', t('form.terms'))} style={{ color: colors.primaryColor }}>
                {t('form.terms')}
              </Text>{' '}
              {t('form.and')}{' '}
              <Text onPress={() => openWeb('https://example.com/privacy', t('form.privacy'))} style={{ color: colors.secondaryColor }}>
                {t('form.privacy')}
              </Text>
              {t('form.agreeSuffix')}
            </Text>
          }
        />
        {errors.agree ? <Text style={styles.error}>{errors.agree}</Text> : null}
      </View>

      <Pressable
        onPress={onSubmit}
        style={({ pressed }) => [
          styles.cta,
          (!canSubmit || submitting) && { opacity: 0.5 },
          pressed && canSubmit && { opacity: 0.95 },
        ]}
        disabled={submitting || !canSubmit}
        accessibilityRole="button"
        accessibilityState={{ disabled: submitting || !canSubmit }}
      >
        <Text style={styles.ctaText}>
          {submitting ? t('form.sending') : t('form.send')}
        </Text>
      </Pressable>

      <Text style={styles.footerText}>{t('form.footerSignin')}</Text>

      <ModalWebView
        visible={!!webOpen}
        url={webOpen?.url ?? ''}
        title={webOpen?.title}
        onClose={closeWeb}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  noticeCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F4B4C0',
    padding: 16,
    marginBottom: 16,
    backgroundColor: 'rgba(200,16,46,0.05)',
  },
  badgeRow: {
    marginBottom: 12,
  },
  noticeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#C8102E',
    color: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textColor,
    marginBottom: 4,
  },
  sectionSub: {
    color: colors.secondaryTextColor,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
  },
  col: {
    flex: 1,
  },
  gap: {
    width: 16,
  },
  cta: {
    marginTop: 16,
    backgroundColor: colors.primaryColor,
    borderRadius: 12,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  ctaText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },
  error: {
    marginTop: 4,
    color: '#DC2626',
    fontSize: 12,
  },
  footerText: {
    textAlign: 'center',
    marginTop: 16,
    color: colors.secondaryTextColor,
  },
});
