'use client';

import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

import { useCountdown } from '@/features/homepage/hooks/use-countdown';
import { useI18n } from '@/libs/i18n';

function zeroPad(value: number): string {
	return String(value).padStart(2, '0');
}

/* ------------------------------------------------------------------ */
/*  DigitCard — single glassmorphism digit card                       */
/*  Mobile: 48×76px | Tablet: 60×96px | Desktop: 77×123px            */
/* ------------------------------------------------------------------ */
function DigitCard({ digit }: { digit: string }): React.ReactElement {
	return (
		<div
			className="digit-card flex items-center justify-center w-12 h-19 md:w-15 md:h-24 lg:w-19.25 lg:h-30.75"
			style={{
				background:
					'linear-gradient(180deg, #FFF 0%, rgba(255, 255, 255, 0.10) 100%)',
				opacity: 0.5,
				border: '0.75px solid #FFEA9E',
				borderRadius: 12,
				backdropFilter: 'blur(25px)',
				WebkitBackdropFilter: 'blur(25px)',
			}}
		>
			<span
				key={digit}
				className="text-[44px] md:text-[56px] lg:text-[73.73px]"
				style={{
					fontFamily: 'var(--font-digital-numbers, monospace)',
					color: '#FFFFFF',
					lineHeight: 1,
					animation: 'digitFlip 300ms ease-in-out',
				}}
			>
				{digit}
			</span>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  CountdownUnit — pair of digit cards + label (e.g. "05" + "DAYS")  */
/* ------------------------------------------------------------------ */
function CountdownUnit({
	value,
	label,
	ariaLabel,
}: {
	value: number;
	label: string;
	ariaLabel: string;
}): React.ReactElement {
	const padded = zeroPad(value);
	return (
		<div
			className="flex flex-col items-center gap-3 md:gap-3.5 lg:gap-5.25"
			aria-label={ariaLabel}
		>
			<div className="flex gap-2.5 md:gap-3.5 lg:gap-5.25">
				<DigitCard digit={padded[0]} />
				<DigitCard digit={padded[1]} />
			</div>
			<span
				className="text-base md:text-2xl lg:text-4xl font-bold text-white text-center"
				style={{
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
				}}
			>
				{label}
			</span>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/*  PrelaunchCountdown — main client component                        */
/* ------------------------------------------------------------------ */
export default function PrelaunchCountdown({
	targetDatetime,
}: {
	targetDatetime: string;
}): React.ReactElement {
	const { days, hours, minutes, isStarted } = useCountdown(targetDatetime);
	const { t } = useI18n();
	const router = useRouter();

	// Redirect to homepage when countdown expires (FR-004)
	useEffect(() => {
		if (isStarted) {
			router.push('/');
		}
	}, [isStarted, router]);

	return (
		<>
			{/* Digit flip animation + backdrop-filter fallback */}
			<style>{`
				@keyframes digitFlip {
					from { opacity: 0; transform: translateY(-8px); }
					to { opacity: 1; transform: translateY(0); }
				}
				@supports not (backdrop-filter: blur(1px)) {
					.digit-card {
						background: rgba(255, 255, 255, 0.15) !important;
						border: 0.75px solid rgba(255, 234, 158, 0.6) !important;
					}
				}
			`}</style>

			<div
				role="timer"
				aria-live="polite"
				className="flex flex-col items-center gap-4 px-4 py-6 md:gap-5 md:p-12 lg:gap-6 lg:px-36 lg:py-24"
			>
				{/* Heading — Montserrat Bold Italic */}
				<h1
					className="text-xl leading-7 md:text-[28px] md:leading-9 lg:text-4xl lg:leading-12 text-white text-center font-bold italic"
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					}}
				>
					{t('prelaunch.heading')}
				</h1>

				{/* Countdown row — 3 units */}
				<div className="flex items-start gap-5 md:gap-10 lg:gap-15">
					<CountdownUnit
						value={days}
						label={t('countdown.days')}
						ariaLabel={`${days} ${t('countdown.days').toLowerCase()}`}
					/>
					<CountdownUnit
						value={hours}
						label={t('countdown.hours')}
						ariaLabel={`${hours} ${t('countdown.hours').toLowerCase()}`}
					/>
					<CountdownUnit
						value={minutes}
						label={t('countdown.minutes')}
						ariaLabel={`${minutes} ${t('countdown.minutes').toLowerCase()}`}
					/>
				</div>

				{/* No-JS fallback (TR-005) */}
				<noscript>
					<p className="text-white text-center mt-4">
						{t('prelaunch.noJsFallback')}
					</p>
				</noscript>
			</div>
		</>
	);
}
