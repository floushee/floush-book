import { createContext, useContext, useEffect, type ReactNode } from 'react';

/**
 * All languages the app supports.
 *
 * To add a language, extend this union (for example `'de' | 'en'`).
 * TypeScript will then report every translation table that is still missing it.
 */
export type Locale = 'de';

export const DEFAULT_LOCALE: Locale = 'de';

/** A value that exists once per language: a text, a word list, a keyboard layout, ... */
export type Translations<T> = Record<Locale, T>;

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  // Tells the browser (and screen readers) which language the page is in.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** Returns the entry for the current language from a translation table. */
export function useTranslation<T>(translations: Translations<T>): T {
  return translations[useLocale()];
}
