'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

import type { Locale, TranslationMap } from './types';
import vi from './locales/vi.json';
import en from './locales/en.json';

const STORAGE_KEY = 'saa_lang';
const DEFAULT_LOCALE: Locale = 'vi';

const translations: Record<Locale, TranslationMap> = {
	vi: vi as TranslationMap,
	en: en as TranslationMap,
};

type I18nContextValue = {
	locale: Locale;
	setLocale: (locale: Locale) => void;
	t: (key: string, params?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function storageToLocale(stored: string | null): Locale {
	if (stored === 'EN' || stored === 'en') return 'en';
	return 'vi';
}

function localeToStorage(locale: Locale): string {
	return locale === 'vi' ? 'VN' : 'EN';
}

export function I18nProvider({ children }: { children: React.ReactNode }): React.ReactElement {
	const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

	// Hydrate from localStorage after mount
	useEffect(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		if (stored) {
			setLocaleState(storageToLocale(stored));
		}
	}, []);

	const setLocale = useCallback((newLocale: Locale): void => {
		setLocaleState(newLocale);
		localStorage.setItem(STORAGE_KEY, localeToStorage(newLocale));
	}, []);

	const t = useCallback(
		(key: string, params?: Record<string, string | number>): string => {
			let value = translations[locale][key] ?? translations[DEFAULT_LOCALE][key] ?? key;
			if (params) {
				Object.entries(params).forEach(([k, v]) => {
					value = value.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
				});
			}
			return value;
		},
		[locale],
	);

	return (
		<I18nContext.Provider value={{ locale, setLocale, t }}>
			{children}
		</I18nContext.Provider>
	);
}

export function useI18n(): I18nContextValue {
	const ctx = useContext(I18nContext);
	if (!ctx) {
		throw new Error('useI18n must be used within <I18nProvider>');
	}
	return ctx;
}
