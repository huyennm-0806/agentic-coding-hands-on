'use client';

import React from 'react';

import { useI18n } from '@/libs/i18n';

/**
 * Section title block for the Awards Information page.
 * Caption + divider + main heading in gold.
 */
export default function AwardsSectionTitle(): React.ReactElement {
	const { t } = useI18n();

	return (
		<div className="flex flex-col items-center gap-4 pt-8">
			<p
				style={{
					fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
					fontSize: 24,
					fontWeight: 700,
					color: '#FFFFFF',
					margin: 0,
					lineHeight: '32px',
					textAlign: 'center',
				}}
			>
				{t('awards.saaCaption')}
			</p>

			<div
				className="w-full sm:w-[480px]"
				style={{
					height: 1,
					background: '#2E3940',
				}}
			/>

			<h1
				className="text-[32px] leading-[40px] sm:text-[57px] sm:leading-[64px]"
				style={{
					fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
					fontWeight: 700,
					color: '#FFEA9E',
					margin: 0,
					letterSpacing: '-0.25px',
					textAlign: 'center',
				}}
			>
				{t('awards.saaHeading')}
			</h1>
		</div>
	);
}
