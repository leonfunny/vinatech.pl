import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

export const locales = ['vi', 'pl', 'en', 'cs', 'de', 'fr'] as const;
export type Locale = typeof locales[number];

export const localeNames: Record<Locale, string> = {
  vi: 'Tiếng Việt',
  pl: 'Polski',
  en: 'English',
  cs: 'Čeština',
  de: 'Deutsch',
  fr: 'Français',
};

export const localeFlags: Record<Locale, string> = {
  vi: '🇻🇳',
  pl: '🇵🇱',
  en: '🇬🇧',
  cs: '🇨🇿',
  de: '🇩🇪',
  fr: '🇫🇷',
};

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as Locale)) notFound();

  return {
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
