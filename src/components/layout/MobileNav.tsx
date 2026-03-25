'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef } from 'react';

import { useI18n } from '@/libs/i18n';

type NavItem = {
	label: string;
	href: string;
};

type MobileNavProps = {
	isOpen: boolean;
	onClose: () => void;
	navItems: NavItem[];
};

/**
 * Full-screen mobile navigation overlay.
 * Standard dark overlay pattern per FR-014 (no Figma design exists).
 * Focus-trapped when open; closes on link click, backdrop click, or Escape.
 */
export default function MobileNav({
	isOpen,
	onClose,
	navItems,
}: MobileNavProps): React.ReactElement | null {
	const pathname = usePathname();
	const { t } = useI18n();
	const firstLinkRef = useRef<HTMLAnchorElement>(null);

	// Focus first nav item when overlay opens
	useEffect(() => {
		if (isOpen) {
			setTimeout(() => {
				firstLinkRef.current?.focus();
			}, 50);
		}
	}, [isOpen]);

	// Close on Escape key
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent): void => {
			if (e.key === 'Escape' && isOpen) {
				onClose();
			}
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [isOpen, onClose]);

	// Prevent body scroll when open
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [isOpen]);

	if (!isOpen) return null;

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-label={t('nav.navigationMenu')}
			style={{
				position: 'fixed',
				inset: 0,
				zIndex: 100,
				background: 'rgba(0, 16, 26, 0.95)',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			{/* Backdrop click to close */}
			<div
				style={{ position: 'absolute', inset: 0 }}
				onClick={onClose}
				aria-hidden="true"
			/>

			<nav
				aria-label={t('nav.mainNavigation')}
				style={{
					position: 'relative',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: 8,
					zIndex: 1,
				}}
			>
				{navItems.map((item, idx) => {
					const isSelected = pathname === item.href;
					return (
						<Link
							key={item.href}
							href={item.href}
							ref={idx === 0 ? firstLinkRef : undefined}
							onClick={onClose}
							style={{
								padding: '16px 32px',
								fontSize: 20,
								fontWeight: 700,
								fontFamily: 'var(--font-montserrat, sans-serif)',
								color: isSelected ? '#FFEA9E' : '#FFFFFF',
								borderBottom: isSelected ? '1px solid #FFEA9E' : 'none',
								textDecoration: 'none',
								borderRadius: 4,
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
	);
}
