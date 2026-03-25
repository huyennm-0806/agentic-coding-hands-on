'use client';

import Image from 'next/image';

import { useI18n } from '@/libs/i18n';

type KVBannerProps = {
	onWriteKudo: () => void;
};

/** Key Visual banner for the Kudos Live Board top section.
 *  Matches Figma frame 2940:13437 — hero illustration background,
 *  subtitle, S*KUDOS logo, and two CTA pill buttons.
 */
export default function KVBanner({ onWriteKudo }: KVBannerProps): React.ReactElement {
	const { t } = useI18n();

	const pillStyle: React.CSSProperties = {
		display: 'flex',
		alignItems: 'center',
		gap: 8,
		padding: '16px 24px',
		borderRadius: 999,
		backgroundColor: 'rgba(255,255,255,0.1)',
		border: '1px solid #2E3940',
		cursor: 'pointer',
		fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
		fontWeight: 400,
		fontSize: 14,
		color: 'rgba(255,255,255,0.6)',
		transition: 'background-color 0.2s',
	};

	const handleHover = (e: React.MouseEvent<HTMLButtonElement>): void => {
		e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)';
	};
	const handleLeave = (e: React.MouseEvent<HTMLButtonElement>): void => {
		e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
	};

	return (
		<section
			style={{
				width: '100%',
				minHeight: 280,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				gap: 24,
				padding: '96px 24px 48px',
				position: 'relative',
				overflow: 'hidden',
			}}
		>
			{/* Background — hero illustration (same artwork as homepage) */}
			<Image
				src="/assets/homepage/images/hero-bg.jpg"
				alt=""
				fill
				priority
				style={{ objectFit: 'cover', objectPosition: 'center 70%' }}
			/>

			{/* Dark overlay for readability */}
			<div
				aria-hidden="true"
				style={{
					position: 'absolute',
					inset: 0,
					background:
						'linear-gradient(180deg, rgba(0,16,26,0.4) 0%, rgba(0,16,26,0.7) 100%)',
					zIndex: 1,
				}}
			/>

			{/* Content */}
			<div
				style={{
					position: 'relative',
					zIndex: 2,
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'flex-start',
					gap: 12,
					width: '100%',
					maxWidth: 1152,
					margin: '0 auto',
				}}
			>
				{/* Subtitle */}
				<span
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontWeight: 700,
						fontSize: 20,
						lineHeight: '28px',
						letterSpacing: '0.5px',
						color: '#FFEA9E',
					}}
				>
					{t('kudosLive.banner.subtitle')}
				</span>

				{/* S*KUDOS logo — SVG asset with correct Sun* icon + KUDOS wordmark */}
				<Image
					src="/assets/homepage/icons/kudos-logo.svg"
					alt="Sun* KUDOS"
					width={364}
					height={74}
					className="w-[240px] sm:w-[300px] lg:w-[364px]"
					style={{ objectFit: 'contain', objectPosition: 'left' }}
				/>

				{/* Two CTA pills side by side */}
				<div
					className="flex-col sm:flex-row"
					style={{
						display: 'flex',
						gap: 16,
						width: '100%',
						marginTop: 54, /* 54 + 12px gap = 66px from KUDOS logo */
					}}
				>
					{/* Write kudo pill */}
					<button
						type="button"
						onClick={onWriteKudo}
						style={{ ...pillStyle, flex: 1 }}
						onMouseEnter={handleHover}
						onMouseLeave={handleLeave}
					>
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
							<path
								d="M11.333 2a1.886 1.886 0 012.667 2.667L5.333 13.333 2 14l.667-3.333L11.333 2z"
								stroke="currentColor"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
						<span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
							{t('kudosLive.banner.cta')}
						</span>
					</button>

					{/* Search Sunner pill */}
					<button
						type="button"
						onClick={() => {
							/* TODO: open search */
						}}
						style={{ ...pillStyle, flex: 'none', whiteSpace: 'nowrap' }}
						onMouseEnter={handleHover}
						onMouseLeave={handleLeave}
					>
						<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
							<circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.5" />
							<path d="M11 11l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
						</svg>
						{t('kudosLive.spotlight.search')}
					</button>
				</div>
			</div>
		</section>
	);
}
