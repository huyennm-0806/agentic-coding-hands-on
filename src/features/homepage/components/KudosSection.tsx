'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';
import type { KudosPromo } from '@/features/homepage/types';

type KudosSectionProps = {
	kudosPromo: KudosPromo;
};

/**
 * Sun* Kudos promotional section.
 * Dark card (1120×500px) with background image, content column, and KUDOS wordmark.
 * Design spec: Node ID 3390:10349.
 */
export default function KudosSection({ kudosPromo }: KudosSectionProps): React.ReactElement {
	const { t } = useI18n();

	return (
		<section
			aria-label="Sun* Kudos"
			style={{
				width: '100%',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
			}}
		>
			{/* Outer 1224px container */}
			<div style={{ width: '100%', maxWidth: 1224, height: 500 }}>
				{/* Inner card 1120×500px */}
				<div
					style={{
						maxWidth: 1120,
						height: 500,
						margin: '0 auto',
						background: '#0F0F0F',
						borderRadius: 16,
						position: 'relative',
						overflow: 'hidden',
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						padding: '0 52px',
					}}
				>
					{/* Background image */}
					<Image
						src={kudosPromo.backgroundImageUrl}
						alt="Sun* Kudos background"
						fill
						style={{ objectFit: 'cover', opacity: 0.4 }}
					/>

					{/* Content column (left) */}
					<div
						style={{
							position: 'relative',
							zIndex: 1,
							width: 457,
							display: 'flex',
							flexDirection: 'column',
							gap: 32,
							justifyContent: 'center',
						}}
					>
						{/* Text block */}
						<div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
							{/* Caption */}
							<p
								style={{
									fontSize: 24,
									fontWeight: 700,
									lineHeight: '32px',
									color: '#FFFFFF',
									fontFamily: 'var(--font-montserrat, sans-serif)',
									margin: 0,
								}}
							>
								{t('kudosPromo.caption')}
							</p>

							{/* Title */}
							<h2
								style={{
									fontSize: 57,
									fontWeight: 700,
									lineHeight: '64px',
									letterSpacing: '-0.25px',
									color: '#FFEA9E',
									fontFamily: 'var(--font-montserrat, sans-serif)',
									margin: 0,
								}}
							>
								{t('kudosPromo.title')}
							</h2>

							{/* Description */}
							<p
								style={{
									fontSize: 16,
									fontWeight: 700,
									lineHeight: '24px',
									letterSpacing: '0.5px',
									color: '#FFFFFF',
									fontFamily: 'var(--font-montserrat, sans-serif)',
									margin: 0,
									textAlign: 'justify',
								}}
							>
								{t('kudosPromo.description')}
							</p>
						</div>

						{/* Chi tiết button */}
						<Link
							href={kudosPromo.ctaLink}
							style={{
								display: 'inline-flex',
								alignItems: 'center',
								gap: 8,
								width: 127,
								height: 56,
								padding: 16,
								borderRadius: 4,
								background: '#FFEA9E',
								fontSize: 16,
								fontWeight: 700,
								lineHeight: '24px',
								letterSpacing: '0.15px',
								color: '#00101A',
								fontFamily: 'var(--font-montserrat, sans-serif)',
								textDecoration: 'none',
								flexShrink: 0,
							}}
							className="hover:bg-[#FFF8E1] active:bg-[#E8C96A] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2 transition-colors"
						>
							{t('awards.detail')}
							<Icon name="ArrowUpRight" size={24} alt="" className="brightness-0" />
						</Link>
					</div>

					{/* S*KUDOS wordmark column (right) */}
					<div
						style={{
							position: 'relative',
							zIndex: 1,
							flex: 1,
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
						}}
					>
						{/* kudos-logo.svg is the full S* flame icon + KUDOS wordmark (364×74 intrinsic) */}
						<Image
							src="/assets/homepage/icons/kudos-logo.svg"
							alt="Sun* Kudos"
							width={364}
							height={74}
							unoptimized
							style={{ width: '100%', height: 'auto', maxWidth: 480 }}
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
