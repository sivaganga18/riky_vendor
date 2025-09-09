import React, { useCallback, useState, type FC } from 'react';
import ContainerView from '../common/ContainerView';
import LoginLayout from '../screenComponents/Login/LoginLayout';
import type { LoginFormValues, LoginFormErrors } from '../screenComponents/Login/LoginForm';
import { validateLogin } from '../../utils/validation';
import { useI18n } from '../../i18n';

const initialValues: LoginFormValues = {
  email: '',
  password: '',
  remember: false,
};

const LoginScreen: FC = () => {
  const { t } = useI18n();
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const onChange: <K extends keyof LoginFormValues>(key: K, value: LoginFormValues[K]) => void = useCallback(
    (key, value) => {
      setValues(prev => {
        const next = { ...prev, [key]: value } as LoginFormValues;
        const all = validateLogin(next, t);
        setErrors(prevErrs => {
          const updated: LoginFormErrors = { ...prevErrs };
          const apply = (k: keyof LoginFormValues) => {
            if ((all as any)[k]) (updated as any)[k] = (all as any)[k];
            else delete (updated as any)[k];
          };
          apply(key as keyof LoginFormValues);
          return updated;
        });
        return next;
      });
    },
    [t],
  );

  const onSubmit = useCallback(async () => {
    const e = validateLogin(values, t);
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    try {
      setSubmitting(true);
      // TODO: sign-in API
    } finally {
      setSubmitting(false);
    }
  }, [values, t]);

  return (
    <ContainerView>
      <LoginLayout
        values={values}
        errors={errors}
        onChange={onChange}
        onSubmit={onSubmit}
        submitting={submitting}
      />
    </ContainerView>
  );
};

export default LoginScreen;
