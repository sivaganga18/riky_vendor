import React, { useCallback, useMemo, useState, type FC } from 'react';
import RegisterLayout from '../screenComponents/Register/RegisterLayout';
import ContainerView from '../common/ContainerView';
import { RegisterFormValues, RegisterFormErrors } from '../screenComponents/Register/RegisterForm';
import { validateRegister } from '../../utils/validation';
import { useI18n } from '../../i18n';

const initialValues: RegisterFormValues = {
  location: '',
  companyName: '',
  contactPerson: '',
  email: '',
  password: '',
  mobile: '',
  preferredLanguage: undefined,
  agree: false,
};

const RegisterScreen: FC = () => {
  const { t } = useI18n();
  const [values, setValues] = useState<RegisterFormValues>(initialValues);
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const onChange: <K extends keyof RegisterFormValues>(
    key: K,
    value: RegisterFormValues[K],
  ) => void = useCallback((key, value) => {
    setValues(prev => {
      const next = { ...prev, [key]: value } as RegisterFormValues;
      // If location changed away from CN, clear preferredLanguage
      if (key === 'location' && value !== 'cn') (next as any).preferredLanguage = undefined;

      // Run a full validation once, but only merge errors for impacted fields
      const all = validateRegister(next, t);
      setErrors(prevErrs => {
        const updated = { ...prevErrs } as RegisterFormErrors;

        const apply = (k: keyof RegisterFormValues) => {
          if ((all as any)[k]) (updated as any)[k] = (all as any)[k];
          else delete (updated as any)[k];
        };

        // Always update the changed field
        apply(key as keyof RegisterFormValues);

        // Update dependent fields
        if (key === 'location' || key === 'mobile') apply('mobile');
        if (key === 'location' || key === 'preferredLanguage') apply('preferredLanguage');
        if (key === 'agree') apply('agree');

        return updated;
      });

      return next;
    });
  }, [t]);

  const validate = useCallback((v: RegisterFormValues): RegisterFormErrors => validateRegister(v, t), [t]);

  const onSubmit = useCallback(async () => {
    const e = validateRegister(values, t);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    try {
      setSubmitting(true);
      // Simulate API request
      // await new Promise(res => setTimeout(res, 1000));
      // Reset or navigate after success
      // navigation.navigate('VerifyEmail')
    } finally {
      setSubmitting(false);
    }
  }, [validate, values]);

  return (
    <ContainerView>
      <RegisterLayout
        values={values}
        errors={errors}
        onChange={onChange}
        onSubmit={onSubmit}
        submitting={submitting}
      />
    </ContainerView>
  );
};

export default RegisterScreen;
