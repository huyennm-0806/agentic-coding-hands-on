'use client';

import React, { useState, useEffect, useRef } from 'react';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';

type NotificationButtonProps = {
	unreadCount: number;
};

/**
 * Notification bell button with optional red badge.
 * Badge is 8×8px per design spec (color: #FF0000).
 */
export default function NotificationButton({
	unreadCount,
}: NotificationButtonProps): React.ReactElement {
	const { t } = useI18n();
	const [isOpen, setIsOpen] = useState(false);
	const hasBadge = unreadCount > 0;
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleMouseDown = (event: MouseEvent): void => {
			if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
				setIsOpen(false);
			}
		};
		const handleKeyDown = (event: KeyboardEvent): void => {
			if (event.key === 'Escape') {
				setIsOpen(false);
			}
		};
		document.addEventListener('mousedown', handleMouseDown);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('mousedown', handleMouseDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, []);

	return (
		<div ref={containerRef} className="relative">
			<button
				type="button"
				aria-label={t('notification.label')}
				aria-expanded={isOpen}
				onClick={() => setIsOpen((prev) => !prev)}
				className={[
					'relative flex items-center justify-center',
					'w-10 h-10 p-[10px] rounded',
					'hover:bg-white/10 transition-colors',
					'focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2',
					'cursor-pointer',
				].join(' ')}
			>
				<Icon name="Bell" size={20} alt="" />
				{hasBadge && (
					<span
						aria-label={t('notification.unread')}
						style={{
							position: 'absolute',
							top: 0,
							right: 0,
							width: 8,
							height: 8,
							borderRadius: '100px',
							background: 'var(--color-notification-badge, #FF0000)',
						}}
					/>
				)}
			</button>

			{/* Notification panel stub */}
			{isOpen && (
				<div
					role="dialog"
					aria-label={t('notification.label')}
					style={{
						position: 'absolute',
						top: '100%',
						right: 0,
						marginTop: 8,
						width: 320,
						background: '#0B0F12',
						border: '1px solid #2E3940',
						borderRadius: 8,
						padding: 16,
						zIndex: 60,
						color: '#FFFFFF',
					}}
				>
					<p
						style={{
							fontSize: 14,
							fontWeight: 700,
							fontFamily: 'var(--font-montserrat, sans-serif)',
						}}
					>
						{t('notification.label')}
					</p>
					<p
						style={{
							fontSize: 14,
							color: 'rgba(255,255,255,0.6)',
							marginTop: 8,
							fontFamily: 'var(--font-montserrat, sans-serif)',
						}}
					>
						{/* TODO: Notification panel content — see Open Question #6 */}
						{t('notification.empty')}
					</p>
				</div>
			)}
		</div>
	);
}
