'use client';

import React from 'react';
import Image from 'next/image';

import { useI18n, localeToLanguage, languageToLocale } from '@/libs/i18n';
import LanguageSelector from '@/features/auth/components/LanguageSelector';
import LoginButton from '@/features/auth/components/LoginButton';
import type { AuthError } from '@/features/auth/types';

type LoginPageContentProps = {
	errorParam: AuthError;
};

export default function LoginPageContent({ errorParam }: LoginPageContentProps): React.ReactElement {
	const { t, locale, setLocale } = useI18n();

	return (
		<>
			{/* ── Fixed header bar ── */}
			<header className="fixed top-0 w-full z-10 flex items-center justify-between h-20 px-4 sm:px-8 lg:px-36 bg-bg-header">
				<Image
					src="/assets/login/logos/sun-annual-awards-logo.png"
					alt="Sun Annual Awards 2025"
					width={52}
					height={48}
					priority
				/>
				<LanguageSelector
					selectedLang={localeToLanguage(locale)}
					onLangChange={(lang) => setLocale(languageToLocale(lang))}
				/>
			</header>

			{/* ── Hero / Cover section (B) ── */}
			<main className="flex flex-col px-4 sm:px-8 lg:px-36 pt-[88px] pb-24 min-h-[calc(100vh-91px)]">
				<div className="flex flex-col gap-8 pt-24">
					{/* B.1 — ROOT FURTHER typographic logo */}
					<Image
						src="/assets/login/images/root-further-logo.png"
						alt="ROOT FURTHER – Sun Annual Awards 2025"
						width={451}
						height={200}
						priority
						className="w-auto max-w-full lg:w-[451px]"
					/>

					{/* B.2 + B.3 — Tagline and login button */}
					<div className="flex flex-col gap-6">
						<p className="font-[family-name:var(--font-montserrat)] font-bold text-base lg:text-xl leading-10 tracking-[0.5px] text-white max-w-[480px]">
							{t('auth.tagline1')}
							<br />
							{t('auth.tagline2')}
						</p>

						<LoginButton errorParam={errorParam} />
					</div>
				</div>
			</main>
		</>
	);
}
