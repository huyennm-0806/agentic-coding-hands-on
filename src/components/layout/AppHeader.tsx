'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';

import { useI18n, localeToLanguage, languageToLocale } from '@/libs/i18n';
import LanguageSelector from '@/features/auth/components/LanguageSelector';
import Icon from '@/components/ui/Icon';
import NotificationButton from '@/components/layout/NotificationButton';
import UserAvatarMenu from '@/components/layout/UserAvatarMenu';
import MobileNav from '@/components/layout/MobileNav';

type User = {
	id: string;
	email?: string;
	role?: string;
	avatarUrl?: string;
};

type AppHeaderProps = {
	user: User | null;
	unreadNotificationCount: number;
};

/**
 * Sticky site-wide header with logo, nav links, language selector,
 * notification button, and user avatar menu.
 * Client Component — uses browser APIs (localStorage, pathname).
 */
export default function AppHeader({
	user,
	unreadNotificationCount,
}: AppHeaderProps): React.ReactElement {
	const pathname = usePathname();
	const { t, locale, setLocale } = useI18n();
	const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

	const navItems = [
		{ label: t('nav.aboutSaa'), href: '/' },
		{ label: t('nav.awardsInformation'), href: '/awards-information' },
		{ label: t('nav.sunKudos'), href: '/kudos' },
	];

	return (
		<>
			<header
				style={{
					position: 'sticky',
					top: 0,
					zIndex: 50,
					width: '100%',
					height: 80,
					padding: '12px 144px',
					background: 'var(--color-bg-header, rgba(0,0,0,0.8))',
					backdropFilter: 'blur(10px)',
					WebkitBackdropFilter: 'blur(10px)',
					display: 'flex',
					flexDirection: 'row',
					justifyContent: 'space-between',
					alignItems: 'center',
				}}
			>
				{/* Left group: Logo + Nav */}
				<div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 64 }}>
					{/* SAA Logo */}
					<Link
						href="/"
						onClick={() => window.scrollTo(0, 0)}
						aria-label={t('header.homeAriaLabel')}
						className="focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2 rounded"
					>
						<Image
							src="/assets/homepage/logos/saa-logo-header.png"
							alt={t('header.logoAlt')}
							width={52}
							height={48}
							priority
						/>
					</Link>

					{/* Desktop Nav Links */}
					<nav
						aria-label={t('nav.mainNavigation')}
						className="hidden md:flex"
						style={{ flexDirection: 'row', gap: 24, display: 'flex' }}
					>
						{navItems.map((item) => {
							const isSelected =
								item.href === '/'
									? pathname === '/'
									: pathname.startsWith(item.href);
							return (
								<Link
									key={item.href}
									href={item.href}
									onClick={item.href === '/' ? () => window.scrollTo(0, 0) : undefined}
									style={{
										padding: 16,
										height: 52,
										fontSize: 14,
										fontWeight: 700,
										lineHeight: '20px',
										fontFamily: 'var(--font-montserrat, sans-serif)',
										color: isSelected ? '#FFEA9E' : '#FFFFFF',
										borderBottom: isSelected ? '1px solid #FFEA9E' : 'none',
										textShadow: isSelected
											? '0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287'
											: 'none',
										textDecoration: 'none',
										borderRadius: 4,
										display: 'flex',
										alignItems: 'center',
										whiteSpace: 'nowrap',
										transition: 'background 0.15s',
									}}
									className="hover:bg-[rgba(255,234,158,0.1)] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
								>
									{item.label}
								</Link>
							);
						})}
					</nav>
				</div>

				{/* Right group: Bell + Language + Avatar */}
				<div
					className="hidden md:flex"
					style={{ flexDirection: 'row', alignItems: 'center', gap: 16, display: 'flex' }}
				>
					{/* Notification button — always visible */}
					<NotificationButton unreadCount={unreadNotificationCount} />

					{/* Language selector — reused from auth */}
					<LanguageSelector
						selectedLang={localeToLanguage(locale)}
						onLangChange={(lang) => setLocale(languageToLocale(lang))}
					/>

					{/* User avatar menu — dropdown when logged in, login link when not */}
					{user !== null ? (
						<UserAvatarMenu user={user} />
					) : (
						<a
							href="/login"
							aria-label={t('header.loginAriaLabel')}
							style={{
								width: 40,
								height: 40,
								padding: 10,
								border: '1px solid #998C5F',
								borderRadius: 4,
								background: 'transparent',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								textDecoration: 'none',
							}}
							className="hover:bg-[rgba(255,234,158,0.1)] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2 transition-colors"
						>
							<Icon name="UserAvatar" size={20} alt={t('header.loginAlt')} />
						</a>
					)}
				</div>

				{/* Mobile hamburger button */}
				<button
					type="button"
					aria-label={isMobileNavOpen ? t('header.closeMenu') : t('header.openMenu')}
					aria-expanded={isMobileNavOpen}
					aria-controls="mobile-nav"
					onClick={() => setIsMobileNavOpen((prev) => !prev)}
					className="flex md:hidden items-center justify-center w-11 h-11 rounded focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2 cursor-pointer"
					style={{ background: 'transparent', border: 'none', color: '#FFFFFF' }}
				>
					{isMobileNavOpen ? (
						/* Close icon */
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<path d="M18 6L6 18M6 6l12 12" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
						</svg>
					) : (
						/* Hamburger icon */
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<path d="M3 12H21M3 6H21M3 18H21" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
						</svg>
					)}
				</button>
			</header>

			{/* aria-live region for language change announcements */}
			<div
				aria-live="polite"
				aria-atomic="true"
				className="sr-only"
				id="lang-announcement"
			>
				{locale === 'vi' ? t('header.langSwitchedVi') : t('header.langSwitchedEn')}
			</div>

			{/* Mobile Nav overlay */}
			<div id="mobile-nav">
				<MobileNav
					isOpen={isMobileNavOpen}
					onClose={() => setIsMobileNavOpen(false)}
					navItems={navItems}
				/>
			</div>
		</>
	);
}
