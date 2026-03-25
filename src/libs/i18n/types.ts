export type Locale = 'vi' | 'en';

export type TranslationMap = Record<string, string>;

/** Flat key→string map per locale */
export type Translations = Record<Locale, TranslationMap>;

/** Maps the legacy Language type ('VN'|'EN') to Locale */
export function languageToLocale(lang: 'VN' | 'EN'): Locale {
	return lang === 'VN' ? 'vi' : 'en';
}

export function localeToLanguage(locale: Locale): 'VN' | 'EN' {
	return locale === 'vi' ? 'VN' : 'EN';
}
