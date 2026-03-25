'use client';

import React from 'react';

import { useCountdown } from '@/features/homepage/hooks/use-countdown';
import { useI18n } from '@/libs/i18n';

type CountdownTimerProps = {
	targetDatetime: string;
};

type DigitTileProps = {
	value: number;
	label: string;
};

function zeroPad(n: number): string {
	return String(n).padStart(2, '0');
}

function DigitTile({ value, label }: DigitTileProps): React.ReactElement {
	const digits = zeroPad(value).split('');

	return (
		<div
			className="flex flex-col items-center"
			style={{ gap: 14, width: 116, height: 128, justifyContent: 'center' }}
		>
			{/* Digit tiles row */}
			<div className="flex flex-row" style={{ gap: 4 }}>
				{digits.map((digit, i) => (
					<div
						key={i}
						style={{
							width: 51,
							height: 82,
							background: 'linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.10) 100%)',
							border: '0.5px solid #FFEA9E',
							borderRadius: 8,
							opacity: 0.5,
							backdropFilter: 'blur(16.64px)',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						<span
							style={{
								// TODO(fonts): replace with next/font/local once font files provided by design team
								fontFamily: 'var(--font-digital-numbers), font-mono, monospace',
								fontSize: 49,
								fontWeight: 400,
								color: '#FFFFFF',
								lineHeight: 1,
							}}
						>
							{digit}
						</span>
					</div>
				))}
			</div>

			{/* Label */}
			<span
				style={{
					fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
					fontSize: 24,
					fontWeight: 700,
					lineHeight: '32px',
					color: '#FFFFFF',
				}}
			>
				{label}
			</span>
		</div>
	);
}

/**
 * Client Component (lazy-loaded via next/dynamic) — real-time countdown timer.
 * Displays Days, Hours, Minutes. Updates every 60 seconds.
 * Shows "Coming soon" label when event has not started.
 */
export default function CountdownTimer({ targetDatetime }: CountdownTimerProps): React.ReactElement {
	const { days, hours, minutes, isStarted } = useCountdown(targetDatetime);
	const { t } = useI18n();

	return (
		<div
			aria-live="polite"
			aria-label={t('countdown.ariaLabel')}
			style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
		>
			{!isStarted && (
				<p
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 24,
						fontWeight: 700,
						lineHeight: '32px',
						color: '#FFFFFF',
						margin: 0,
					}}
				>
					{t('countdown.comingSoon')}
				</p>
			)}

			<div
				className="flex flex-row"
				style={{ gap: 40 }}
				aria-label={t('countdown.timerAriaLabel', { days: String(days), hours: String(hours), minutes: String(minutes) })}
			>
				<DigitTile value={days} label={t('countdown.days')} />
				<DigitTile value={hours} label={t('countdown.hours')} />
				<DigitTile value={minutes} label={t('countdown.minutes')} />
			</div>
		</div>
	);
}
