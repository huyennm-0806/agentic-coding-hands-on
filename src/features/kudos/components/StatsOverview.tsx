'use client';

import React from 'react';

import { useI18n } from '@/libs/i18n';
import type { UserStats } from '@/features/kudos/types/live-board';
import StatRow from '@/features/kudos/components/StatRow';

type StatsOverviewProps = {
	stats: UserStats;
	onOpenSecretBox: () => void;
	isOpeningBox: boolean;
};

export default function StatsOverview({ stats, onOpenSecretBox, isOpeningBox }: StatsOverviewProps): React.ReactElement {
	const { t } = useI18n();
	const isDisabled = stats.secret_boxes_unopened === 0;

	return (
		<div
			role="list"
			aria-label="Kudos Statistics"
			style={{
				backgroundColor: '#0B0F12',
				border: '1px solid #998C5F',
				borderRadius: 12,
				padding: 20,
			}}
		>
			{/* Kudos received */}
			<StatRow label={t('kudosLive.stats.kudosReceived')} value={stats.kudos_received} />

			{/* Kudos sent */}
			<StatRow label={t('kudosLive.stats.kudosSent')} value={stats.kudos_sent} />

			{/* Hearts received with fire icon + multiplier */}
			<StatRow
				label={t('kudosLive.stats.heartsReceived')}
				value={stats.hearts_received}
				icon={stats.is_multiplier_active ? <span style={{ fontSize: 18 }}>🔥</span> : undefined}
				multiplier={stats.is_multiplier_active ? stats.hearts_multiplier : null}
			/>

			{/* Divider */}
			<div
				style={{
					height: 1,
					backgroundColor: '#2E3940',
					margin: '12px 0',
				}}
			/>

			{/* Secret boxes opened */}
			<StatRow label={t('kudosLive.stats.secretBoxOpened')} value={stats.secret_boxes_opened} />

			{/* Secret boxes unopened */}
			<StatRow label={t('kudosLive.stats.secretBoxUnopened')} value={stats.secret_boxes_unopened} />

			{/* Open Secret Box button */}
			<button
				type="button"
				onClick={onOpenSecretBox}
				disabled={isDisabled || isOpeningBox}
				style={{
					width: '100%',
					marginTop: 16,
					padding: '12px 24px',
					backgroundColor: '#FFEA9E',
					color: '#00101A',
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontWeight: 700,
					fontSize: 16,
					border: 'none',
					borderRadius: 8,
					cursor: isDisabled || isOpeningBox ? 'not-allowed' : 'pointer',
					opacity: isDisabled ? 0.5 : 1,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 8,
					transition: 'background-color 0.15s ease',
				}}
				onMouseEnter={(e) => {
					if (!isDisabled && !isOpeningBox) {
						(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FFF8E1';
					}
				}}
				onMouseLeave={(e) => {
					(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FFEA9E';
				}}
				onMouseDown={(e) => {
					if (!isDisabled && !isOpeningBox) {
						(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#E8C96A';
					}
				}}
				onMouseUp={(e) => {
					if (!isDisabled && !isOpeningBox) {
						(e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FFF8E1';
					}
				}}
			>
				{isOpeningBox ? (
					<span
						style={{
							display: 'inline-block',
							width: 18,
							height: 18,
							border: '2px solid #00101A',
							borderTopColor: 'transparent',
							borderRadius: '50%',
							animation: 'spin 0.6s linear infinite',
						}}
					/>
				) : (
					<>
						<span>🎁</span>
						<span>{t('kudosLive.stats.openSecretBox')}</span>
					</>
				)}
			</button>
		</div>
	);
}
