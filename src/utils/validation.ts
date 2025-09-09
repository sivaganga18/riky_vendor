// Generic validation helpers and a Register form validator
import type { RegisterFormValues, RegisterFormErrors } from '../components/screenComponents/Register/RegisterForm';

// Basic rules
export const required = (msg = 'This field is required') => (v: unknown) =>
  v === undefined || v === null || (typeof v === 'string' && v.trim() === '')
    ? msg
    : undefined;

export const email = (msg = 'Enter a valid email') => (v: unknown) =>
  typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
    ? undefined
    : msg;

export const minLength = (n: number, msg?: string) => (v: unknown) =>
  typeof v === 'string' && v.length >= n ? undefined : msg ?? `Must be at least ${n} characters`;

export const mustBeTrue = (msg = 'You must agree to continue') => (v: unknown) =>
  v === true ? undefined : msg;

// Phone validators
const phoneGeneric = (msg = 'Enter a valid phone number') => (v: unknown) =>
  typeof v === 'string' && /[0-9]{6,}/.test(v.replace(/\D/g, '')) ? undefined : msg;

const phoneUK = (msg = 'Enter a valid UK mobile number') => (v: unknown) => {
  if (typeof v !== 'string') return msg;
  const d = v.replace(/\s|-/g, '');
  // Accept +44XXXXXXXXXX (total 13 incl +), 44XXXXXXXXXX, or 07XXXXXXXXX (11 digits)
  return /^\+?44\d{10}$/.test(d) || /^0?7\d{9}$/.test(d) ? undefined : msg;
};

const phoneCN = (msg = '请输入有效的中国手机号') => (v: unknown) => {
  if (typeof v !== 'string') return msg;
  const d = v.replace(/\s|-/g, '');
  // Accept +86 1[3-9] ######### or 1[3-9]######### (11 digits)
  return /^\+?86?1[3-9]\d{9}$/.test(d) ? undefined : msg;
};


// Generic validator
type Rule<T> = (value: unknown, values: T) => string | undefined;

export function validateWithSchema<T extends Record<string, any>>(
  values: T,
  schema: Partial<Record<keyof T, Array<Rule<T>>>>,
): Partial<Record<keyof T, string>> {
  const errors: Partial<Record<keyof T, string>> = {};
  (Object.keys(schema) as Array<keyof T>).forEach((key) => {
    const rules = schema[key] ?? [];
    for (const rule of rules) {
      const msg = rule(values[key], values);
      if (msg) {
        errors[key] = msg;
        break;
      }
    }
  });
  return errors;
}

// Register-specific validator
export function validateRegister(
  values: RegisterFormValues,
  t?: (key: string) => string,
): RegisterFormErrors {
  const M = {
    locationRequired: t ? t('errors.locationRequired') : 'Location is required',
    companyNameRequired: t ? t('errors.companyNameRequired') : 'Company name is required',
    contactPersonRequired: t ? t('errors.contactPersonRequired') : 'Contact person is required',
    emailRequired: t ? t('errors.emailRequired') : 'Email is required',
    invalidEmail: t ? t('errors.invalidEmail') : 'Enter a valid email',
    passwordRequired: t ? t('errors.passwordRequired') : 'Password is required',
    passwordMin6: t ? t('errors.passwordMin6') : 'Must be at least 6 characters',
    mobileRequired: t ? t('errors.mobileRequired') : 'Mobile number is required',
    mobileInvalid: t ? t('errors.mobileInvalid') : 'Enter a valid mobile number',
    mobileInvalidUK: t ? t('errors.mobileInvalidUK') : 'Enter a valid UK mobile number',
    mobileInvalidCN: t ? t('errors.mobileInvalidCN') : '请输入有效的中国手机号',
    mustAgree: t ? t('errors.mustAgree') : 'You must agree to continue',
    prefLangRequired: t ? t('errors.prefLangRequired') : 'Preferred language is required',
  } as const;

  const base = validateWithSchema(values, {
    location: [required(M.locationRequired)],
    companyName: [required(M.companyNameRequired)],
    contactPerson: [required(M.contactPersonRequired)],
    email: [required(M.emailRequired), (v) => (email()(v) ? M.invalidEmail : undefined)],
    password: [required(M.passwordRequired), (v) => (minLength(6)(v) ? M.passwordMin6 : undefined)],
    mobile: [required(M.mobileRequired)],
    agree: [mustBeTrue(M.mustAgree)],
  });

  // Phone validation based on location
  const mobileValidators: Array<Rule<RegisterFormValues>> = [];
  if (values.location === 'uk') {
    mobileValidators.push((v) => phoneUK(M.mobileInvalidUK)(v));
  } else if (values.location === 'cn') {
    mobileValidators.push((v) => phoneCN(M.mobileInvalidCN)(v));
  } else {
    mobileValidators.push((v) => phoneGeneric(M.mobileInvalid)(v));
  }
  const mobileErr = mobileValidators.map(fn => fn(values.mobile, values)).find(Boolean);
  if (mobileErr) (base as any).mobile = mobileErr as string;

  if (values.location === 'cn') {
    const extra = validateWithSchema(values, {
      preferredLanguage: [required(M.prefLangRequired)],
    } as any);
    return { ...base, ...extra } as RegisterFormErrors;
  }
  return base as RegisterFormErrors;
}

// Login validation
export type LoginFormValues = { email: string; password: string; remember: boolean };
export type LoginFormErrors = Partial<Record<keyof LoginFormValues, string>>;

export function validateLogin(values: LoginFormValues, t?: (key: string) => string): LoginFormErrors {
  const M = {
    emailRequired: t ? t('errors.emailRequired') : 'Email is required',
    invalidEmail: t ? t('errors.invalidEmail') : 'Enter a valid email',
    passwordRequired: t ? t('errors.passwordRequired') : 'Password is required',
    passwordMin6: t ? t('errors.passwordMin6') : 'Must be at least 6 characters',
  } as const;
  return validateWithSchema(values, {
    email: [required(M.emailRequired), (v) => (email()(v) ? M.invalidEmail : undefined)],
    password: [required(M.passwordRequired), (v) => (minLength(6)(v) ? M.passwordMin6 : undefined)],
  }) as LoginFormErrors;
}

export default {
  required,
  email,
  minLength,
  mustBeTrue,
  validateWithSchema,
  validateRegister,
};
