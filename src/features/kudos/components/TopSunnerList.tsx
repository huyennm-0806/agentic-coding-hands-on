'use client';

import React from 'react';

import { useI18n } from '@/libs/i18n';
import type { SunnerGiftRecipient } from '@/features/kudos/types/live-board';
import SunnerGiftRow from '@/features/kudos/components/SunnerGiftRow';

type TopSunnerListProps = {
	sunners: SunnerGiftRecipient[];
};

export default function TopSunnerList({ sunners }: TopSunnerListProps): React.ReactElement {
	const { t } = useI18n();

	return (
		<div>
			<h3
				style={{
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontWeight: 700,
					fontSize: 18,
					color: '#FFEA9E',
					textTransform: 'uppercase',
					textAlign: 'center',
					marginBottom: 16,
					marginTop: 0,
				}}
			>
				{t('kudosLive.topSunner.title')}
			</h3>

			<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
				{sunners.length === 0 ? (
					<p
						style={{
							textAlign: 'center',
							color: 'rgba(255,255,255,0.4)',
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							fontSize: 14,
							margin: 0,
						}}
					>
						&mdash;
					</p>
				) : (
					sunners.map((sunner, index) => (
						<SunnerGiftRow
							key={index}
							name={sunner.name}
							avatarUrl={sunner.avatar_url}
							description={sunner.prize_description}
						/>
					))
				)}
			</div>
		</div>
	);
}
