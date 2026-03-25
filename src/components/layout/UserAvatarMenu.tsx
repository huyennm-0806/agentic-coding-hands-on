'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';

type User = {
	id: string;
	email?: string;
	role?: string;
	avatarUrl?: string;
};

type UserAvatarMenuProps = {
	user: User;
};

const FONT_FAMILY = 'var(--font-montserrat, Montserrat, sans-serif)';

/**
 * User avatar dropdown — Profile and Logout.
 * Design spec: Frame 721:5223 (Dropdown-profile).
 */
export default function UserAvatarMenu({ user }: UserAvatarMenuProps): React.ReactElement {
	const { t } = useI18n();
	const [isOpen, setIsOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);

	const close = useCallback((): void => setIsOpen(false), []);

	/* Outside click + Escape key close */
	useEffect(() => {
		const handleMouseDown = (e: MouseEvent): void => {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				close();
			}
		};
		const handleKeyDown = (e: KeyboardEvent): void => {
			if (e.key === 'Escape') close();
		};
		document.addEventListener('mousedown', handleMouseDown);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('mousedown', handleMouseDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [close]);

	const handleSignOut = async (): Promise<void> => {
		const { createClient } = await import('@/libs/supabase/client');
		const supabase = createClient();
		await supabase.auth.signOut();
		window.location.href = '/login';
	};

	return (
		<div ref={containerRef} className="relative">
			{/* Avatar trigger button */}
			<button
				type="button"
				aria-label={t('userMenu.accountAriaLabel')}
				aria-expanded={isOpen}
				aria-haspopup="menu"
				onClick={() => setIsOpen((prev) => !prev)}
				style={{
					width: 40,
					height: 40,
					padding: 10,
					border: isOpen ? '1px solid #FFEA9E' : '1px solid #998C5F',
					borderRadius: 4,
					background: isOpen ? 'rgba(255,234,158,0.15)' : 'transparent',
					cursor: 'pointer',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					transition: 'background 0.15s, border-color 0.15s',
				}}
				className="hover:bg-[rgba(255,234,158,0.1)] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
			>
				{user.avatarUrl ? (
					// eslint-disable-next-line @next/next/no-img-element
					<img
						src={user.avatarUrl}
						alt={t('userMenu.avatarAlt')}
						width={20}
						height={20}
						style={{ borderRadius: 2, objectFit: 'cover' }}
					/>
				) : (
					<Icon name="UserAvatar" size={20} alt={t('userMenu.avatarAlt')} />
				)}
			</button>

			{/* Dropdown menu */}
			{isOpen && (
				<div
					role="menu"
					aria-label={t('userMenu.optionsAriaLabel')}
					style={{
						position: 'absolute',
						top: '100%',
						right: 0,
						marginTop: 8,
						padding: 6,
						background: '#00070C',
						border: '1px solid #998C5F',
						borderRadius: 8,
						zIndex: 60,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'flex-start',
					}}
				>
					{/* Profile */}
					<a
						role="menuitem"
						href="/profile"
						onClick={close}
						style={{
							display: 'flex',
							flexDirection: 'row',
							alignItems: 'center',
							gap: 4,
							width: 119,
							height: 56,
							padding: 16,
							background: 'rgba(255, 234, 158, 0.1)',
							borderRadius: 4,
							textDecoration: 'none',
							cursor: 'pointer',
							transition: 'background 150ms ease-in-out',
						}}
						className="hover:bg-[rgba(255,234,158,0.2)] active:bg-[rgba(255,234,158,0.15)] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
					>
						<span
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.15px',
								color: '#FFFFFF',
								textAlign: 'center',
								textShadow: '0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287',
							}}
						>
							{t('userMenu.profile')}
						</span>
						<Icon name="UserAvatar" size={24} alt="" />
					</a>

					{/* Logout */}
					<button
						role="menuitem"
						type="button"
						onClick={() => {
							close();
							void handleSignOut();
						}}
						style={{
							display: 'flex',
							flexDirection: 'row',
							alignItems: 'center',
							gap: 4,
							height: 56,
							padding: 16,
							background: 'transparent',
							borderRadius: 4,
							border: 'none',
							cursor: 'pointer',
							transition: 'background 150ms ease-in-out',
						}}
						className="hover:bg-[rgba(255,234,158,0.1)] active:bg-[rgba(255,234,158,0.15)] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
					>
						<span
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.15px',
								color: '#FFFFFF',
								textAlign: 'center',
							}}
						>
							{t('userMenu.logout')}
						</span>
						<Icon name="ChevronRight" size={24} alt="" />
					</button>
				</div>
			)}
		</div>
	);
}
