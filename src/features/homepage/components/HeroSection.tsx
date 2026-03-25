'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { useI18n } from '@/libs/i18n';

import CountdownTimer from './CountdownTimer';

type HeroSectionProps = {
	targetDatetime: string;
};

/**
 * Homepage hero section content: ROOT FURTHER logo,
 * countdown timer, event info, and CTA buttons.
 * Background is provided by the page-level HeroBackground overlay.
 */
export default function HeroSection({ targetDatetime }: HeroSectionProps): React.ReactElement {
	const { t } = useI18n();

	return (
		<section
			aria-label={t('hero.ariaLabel')}
			style={{
				width: '100%',
			}}
		>
			{/* Content area */}
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: 40,
				}}
			>
				{/* ROOT FURTHER logo */}
				<Image
					src="/assets/homepage/images/root-further-content-logo.png"
					alt="ROOT FURTHER"
					width={451}
					height={200}
					priority
					style={{ objectFit: 'contain' }}
				/>

				{/* Countdown + Event Info block */}
				<div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
					{/* CountdownTimer is lazy-loaded Client Component */}
					<CountdownTimer targetDatetime={targetDatetime} />

					{/* Event info row */}
					<div
						className="flex flex-row flex-wrap"
						style={{ gap: 60, marginTop: 16 }}
						aria-label={t('hero.eventInfoAriaLabel')}
					>
						<div>
							<span
								style={{
									fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
									fontSize: 16,
									fontWeight: 700,
									lineHeight: '24px',
									letterSpacing: '0.15px',
									color: '#FFFFFF',
								}}
							>
								{t('hero.timeLabel')}{' '}
							</span>
							<span
								style={{
									fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
									fontSize: 24,
									fontWeight: 700,
									lineHeight: '32px',
									color: '#FFFFFF',
								}}
							>
								{t('event.date')} — {t('event.time')}
							</span>
						</div>

						<div>
							<span
								style={{
									fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
									fontSize: 16,
									fontWeight: 700,
									lineHeight: '24px',
									letterSpacing: '0.15px',
									color: '#FFFFFF',
								}}
							>
								{t('hero.venueLabel')}{' '}
							</span>
							<span
								style={{
									fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
									fontSize: 24,
									fontWeight: 700,
									lineHeight: '32px',
									color: '#FFFFFF',
								}}
							>
								{t('event.venue')}
							</span>
						</div>
					</div>

					{/* Livestream note */}
					<p
						style={{
							fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
							fontSize: 16,
							fontWeight: 700,
							lineHeight: '24px',
							letterSpacing: '0.5px',
							color: '#FFFFFF',
							margin: 0,
						}}
					>
						{t('event.livestreamNote')}
					</p>
				</div>

				{/* CTA Buttons */}
				<div
					className="flex flex-row flex-wrap"
					style={{ gap: 40, marginTop: 40 }}
				>
					{/* Primary CTA — About Awards */}
					<Link
						href="/awards-information"
						className="inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#FFF8E1] active:bg-[#E8C96A] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
						style={{
							width: 276,
							height: 60,
							padding: '16px 24px',
							background: '#FFEA9E',
							borderRadius: 8,
							fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
							fontSize: 22,
							fontWeight: 700,
							lineHeight: '28px',
							color: '#00101A',
							textDecoration: 'none',
						}}
					>
						{t('hero.aboutAwards')}
						<svg
							width={24}
							height={24}
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<path
								d="M7 17L17 7M17 7H7M17 7V17"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</Link>

					{/* Secondary CTA — About Kudos */}
					<Link
						href="/kudos"
						className="inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#FFEA9E] hover:text-[#00101A] hover:border-transparent active:bg-[#E8C96A] active:border-transparent focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
						style={{
							padding: '16px 24px',
							height: 60,
							background: 'rgba(255,234,158,0.1)',
							border: '1px solid #998C5F',
							borderRadius: 8,
							fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
							fontSize: 22,
							fontWeight: 700,
							lineHeight: '28px',
							color: '#FFFFFF',
							textDecoration: 'none',
						}}
					>
						{t('hero.aboutKudos')}
						<svg
							width={24}
							height={24}
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<path
								d="M7 17L17 7M17 7H7M17 7V17"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</Link>
				</div>
			</div>
		</section>
	);
}
