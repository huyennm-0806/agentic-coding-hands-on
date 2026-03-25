'use client';

import React from 'react';

import { useI18n } from '@/libs/i18n';
import type { AwardCategory } from '@/features/homepage/types';

import AwardCard from './AwardCard';

type AwardsSectionProps = {
	awards: AwardCategory[];
};

/**
 * Awards system section with header and responsive card grid.
 */
export default function AwardsSection({ awards }: AwardsSectionProps): React.ReactElement {
	const { t } = useI18n();

	return (
		<section
			aria-labelledby="awards-section-heading"
			style={{
				width: '100%',
				display: 'flex',
				flexDirection: 'column',
				gap: 80,
			}}
		>
			{/* Section Header */}
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: 16,
				}}
			>
				{/* Caption */}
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
					{t('awards.caption')}
				</p>

				{/* Divider */}
				<div
					style={{
						width: '100%',
						height: 1,
						background: '#2E3940',
					}}
					role="separator"
					aria-hidden="true"
				/>

				{/* Heading */}
				<h2
					id="awards-section-heading"
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 57,
						fontWeight: 700,
						lineHeight: '64px',
						letterSpacing: '-0.25px',
						color: '#FFEA9E',
						margin: 0,
					}}
				>
					{t('awards.heading')}
				</h2>

				{/* Subtitle */}
				<p
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 16,
						fontWeight: 400,
						lineHeight: '24px',
						letterSpacing: '0.5px',
						color: '#FFFFFF',
						margin: 0,
					}}
				>
					{t('awards.subtitle')}
				</p>
			</div>

			{/* Award Cards Grid */}
			{awards.length === 0 ? (
				<p
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 16,
						color: '#FFFFFF',
					}}
				>
					{t('awards.emptyState')}
				</p>
			) : (
				<div
					className="grid grid-cols-2 lg:grid-cols-3"
					style={{ gap: 80 }}
				>
					{awards.map((award) => (
						<AwardCard key={award.id} award={award} />
					))}
				</div>
			)}
		</section>
	);
}
