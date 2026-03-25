'use client';

import Image from 'next/image';
import React, { useEffect, useRef } from 'react';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';

type TheLePanelProps = {
	isOpen: boolean;
	onClose: () => void;
	onOpenWriteKudo?: () => void;
};

const FONT_FAMILY = 'var(--font-montserrat, Montserrat, sans-serif)';

const HERO_TIER_KEYS = [
	{ badge: '/assets/the-le/hero-new.png', altKey: 'theLePanel.newHeroBadge', countKey: 'theLePanel.tier1Count', descKey: 'theLePanel.tier1Description' },
	{ badge: '/assets/the-le/hero-rising.png', altKey: 'theLePanel.risingHeroBadge', countKey: 'theLePanel.tier2Count', descKey: 'theLePanel.tier2Description' },
	{ badge: '/assets/the-le/hero-super.png', altKey: 'theLePanel.superHeroBadge', countKey: 'theLePanel.tier3Count', descKey: 'theLePanel.tier3Description' },
	{ badge: '/assets/the-le/hero-legend.png', altKey: 'theLePanel.legendHeroBadge', countKey: 'theLePanel.tier4Count', descKey: 'theLePanel.tier4Description' },
] as const;

const COLLECTIBLE_BADGES = [
	[
		{ src: '/assets/the-le/badge-revival.png', label: 'REVIVAL', fontSize: 12 },
		{ src: '/assets/the-le/badge-touch-of-light.png', label: 'TOUCH OF LIGHT', fontSize: 11 },
		{ src: '/assets/the-le/badge-stay-gold.png', label: 'STAY GOLD', fontSize: 12 },
	],
	[
		{ src: '/assets/the-le/badge-flow-to-horizon.png', label: 'FLOW TO HORIZON', fontSize: 11 },
		{
			src: '/assets/the-le/badge-beyond-the-boundary.png',
			label: 'BEYOND THE BOUNDARY',
			fontSize: 11,
		},
		{ src: '/assets/the-le/badge-root-further.png', label: 'ROOT FUTHER', fontSize: 11 },
	],
] as const;

/**
 * Thể lệ (Award Rules) side panel — slides in from the right.
 * Displays static KUDOS program rules, Hero badge tiers, collectible icons, and KUDOS QUỐC DÂN.
 * Design spec: Frame 3204:6051.
 */
export default function TheLePanel({ isOpen, onClose, onOpenWriteKudo }: TheLePanelProps): React.ReactElement | null {
	const { t } = useI18n();
	const panelRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!isOpen) return;

		function handleKeyDown(e: KeyboardEvent): void {
			if (e.key === 'Escape') onClose();
		}

		document.addEventListener('keydown', handleKeyDown);
		panelRef.current?.focus();

		return () => document.removeEventListener('keydown', handleKeyDown);
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	return (
		<div
			style={{
				position: 'fixed',
				inset: 0,
				zIndex: 60,
				background: 'rgba(0, 0, 0, 0.5)',
			}}
			onClick={(e) => {
				if (e.target === e.currentTarget) onClose();
			}}
		>
			<div
				ref={panelRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby="thele-title"
				tabIndex={-1}
				style={{
					position: 'fixed',
					top: 0,
					right: 0,
					width: 553,
					height: '100%',
					background: '#00070C',
					padding: '24px 40px 40px',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					gap: 40,
					outline: 'none',
				}}
			>
				{/* Content Area */}
				<div
					style={{
						width: 473,
						display: 'flex',
						flexDirection: 'column',
						gap: 24,
						overflowY: 'auto',
						flex: 1,
					}}
				>
					{/* Title */}
					<h1
						id="thele-title"
						style={{
							fontFamily: FONT_FAMILY,
							fontSize: 45,
							fontWeight: 700,
							lineHeight: '52px',
							color: '#FFEA9E',
							margin: 0,
						}}
					>
						{t('theLePanel.title')}
					</h1>

					{/* Người nhận KUDOS */}
					<section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
						<h2
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 22,
								fontWeight: 700,
								lineHeight: '28px',
								color: '#FFEA9E',
								margin: 0,
							}}
						>
							{t('theLePanel.receiverHeading')}
						</h2>
						<p
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.5px',
								color: '#FFFFFF',
								textAlign: 'justify',
								margin: 0,
							}}
						>
							{t('theLePanel.receiverDescription')}
						</p>

						{/* Hero Tiers */}
						{HERO_TIER_KEYS.map((tier) => (
							<div key={tier.altKey} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
								<div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
									<Image
										src={tier.badge}
										alt={t(tier.altKey)}
										width={126}
										height={22}
										style={{ flexShrink: 0 }}
									/>
									<span
										style={{
											fontFamily: FONT_FAMILY,
											fontSize: 16,
											fontWeight: 700,
											lineHeight: '24px',
											letterSpacing: '0.5px',
											color: '#FFFFFF',
										}}
									>
										{t(tier.countKey)}
									</span>
								</div>
								<p
									style={{
										fontFamily: FONT_FAMILY,
										fontSize: 14,
										fontWeight: 700,
										lineHeight: '20px',
										letterSpacing: '0.1px',
										color: '#FFFFFF',
										textAlign: 'justify',
										margin: 0,
									}}
								>
									{t(tier.descKey)}
								</p>
							</div>
						))}
					</section>

					{/* Người gửi KUDOS */}
					<section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
						<h2
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 22,
								fontWeight: 700,
								lineHeight: '28px',
								color: '#FFEA9E',
								margin: 0,
							}}
						>
							{t('theLePanel.senderHeading')}
						</h2>
						<p
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.5px',
								color: '#FFFFFF',
								textAlign: 'justify',
								margin: 0,
							}}
						>
							{t('theLePanel.senderDescription')}
						</p>

						{/* Badge Grid */}
						<div style={{ padding: '0 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
							{COLLECTIBLE_BADGES.map((row, rowIdx) => (
								<div
									key={rowIdx}
									style={{
										display: 'flex',
										flexDirection: 'row',
										justifyContent: 'space-between',
										gap: 16,
									}}
								>
									{row.map((badge) => (
										<div
											key={badge.label}
											style={{
												width: 80,
												display: 'flex',
												flexDirection: 'column',
												alignItems: 'center',
												gap: 8,
											}}
										>
											<Image
												src={badge.src}
												alt={badge.label}
												width={64}
												height={64}
												style={{
													borderRadius: 100,
													border: '2px solid #FFFFFF',
												}}
											/>
											<span
												style={{
													fontFamily: FONT_FAMILY,
													fontSize: badge.fontSize,
													fontWeight: 700,
													lineHeight: '16px',
													letterSpacing: '0.5px',
													color: '#FFFFFF',
													textAlign: 'center',
												}}
											>
												{badge.label}
											</span>
										</div>
									))}
								</div>
							))}
						</div>

						<p
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.5px',
								color: '#FFFFFF',
								textAlign: 'justify',
								margin: 0,
							}}
						>
							{t('theLePanel.collectAllDescription')}
						</p>
					</section>

					{/* KUDOS QUỐC DÂN */}
					<section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
						<h2
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 24,
								fontWeight: 700,
								lineHeight: '32px',
								color: '#FFEA9E',
								margin: 0,
							}}
						>
							{t('theLePanel.nationalKudosHeading')}
						</h2>
						<p
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.5px',
								color: '#FFFFFF',
								textAlign: 'justify',
								margin: 0,
							}}
						>
							{t('theLePanel.nationalKudosDescription')}
						</p>
					</section>
				</div>

				{/* Footer */}
				<div
					style={{
						width: 473,
						display: 'flex',
						flexDirection: 'row',
						gap: 16,
						flexShrink: 0,
					}}
				>
					{/* Đóng button */}
					<button
						type="button"
						onClick={onClose}
						style={{
							height: 56,
							padding: 16,
							background: 'rgba(255, 234, 158, 0.10)',
							border: '1px solid #998C5F',
							borderRadius: 4,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 8,
							cursor: 'pointer',
						}}
						className="hover:bg-[rgba(255,234,158,0.2)] active:bg-[rgba(255,234,158,0.15)] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
					>
						<Icon name="Close" size={24} alt="" className="brightness-0 invert" />
						<span
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.5px',
								color: '#FFFFFF',
							}}
						>
							{t('theLePanel.close')}
						</span>
					</button>

					{/* Viết KUDOS button */}
					<button
						type="button"
						onClick={() => {
							onClose();
							onOpenWriteKudo?.();
						}}
						style={{
							flex: 1,
							height: 56,
							padding: 16,
							background: '#FFEA9E',
							border: 'none',
							borderRadius: 4,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 8,
							cursor: 'pointer',
						}}
						className="hover:opacity-90 active:opacity-80 focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
					>
						<Icon name="WidgetPen" size={24} alt="" className="brightness-0" />
						<span
							style={{
								fontFamily: FONT_FAMILY,
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.5px',
								color: '#00101A',
							}}
						>
							{t('theLePanel.writeKudo')}
						</span>
					</button>
				</div>
			</div>
		</div>
	);
}
