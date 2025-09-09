import React, { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import en from './en';
import zh from './zh';

export type Locale = 'en' | 'zh';

type Dict = typeof en;

const dictionaries: Record<Locale, Dict> = { en, zh };

type I18nContextType = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

function get(obj: any, path: string, fallback?: any) {
  return path.split('.').reduce((acc, k) => (acc && acc[k] != null ? acc[k] : undefined), obj) ?? fallback;
}

export function I18nProvider({ children, initialLocale = 'en' as Locale }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);

  const t = useMemo(() => {
    const dict = dictionaries[locale];
    return (key: string) => String(get(dict, key, key));
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}

export default { I18nProvider, useI18n };

