'use client';

import React, { useState, useEffect, useCallback } from 'react';

import { useKudosStats } from '@/features/kudos/hooks/useKudosStats';
import type { SunnerGiftRecipient } from '@/features/kudos/types/live-board';
import StatsOverview from '@/features/kudos/components/StatsOverview';
import TopSunnerList from '@/features/kudos/components/TopSunnerList';
import SecretBoxModal from '@/features/kudos/components/SecretBoxModal';

export default function KudosSidebar(): React.ReactElement {
	const { stats, refetch } = useKudosStats();
	const [topSunners, setTopSunners] = useState<SunnerGiftRecipient[]>([]);
	const [isModalOpen, setIsModalOpen] = useState(false);

	useEffect(() => {
		async function fetchTopSunners(): Promise<void> {
			try {
				const res = await fetch('/api/kudos/top-sunners');
				if (!res.ok) throw new Error('Failed to fetch top sunners');
				const json = await res.json() as { data?: SunnerGiftRecipient[] };
				setTopSunners(json.data ?? []);
			} catch {
				// silently fail — sidebar is non-critical
			}
		}
		fetchTopSunners();
	}, []);

	const handleOpenSecretBox = useCallback((): void => {
		setIsModalOpen(true);
	}, []);

	const handleModalClose = useCallback((): void => {
		setIsModalOpen(false);
	}, []);

	const handleModalSuccess = useCallback((): void => {
		refetch();
	}, [refetch]);

	if (!stats) return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
			<div className="animate-pulse" style={{ width: '100%', height: 300, background: '#1A2530', borderRadius: 8 }} />
			<div className="animate-pulse" style={{ width: '100%', height: 400, background: '#1A2530', borderRadius: 8 }} />
		</div>
	);

	return (
		<>
			{isModalOpen && (
				<SecretBoxModal
					unopenedCount={stats.secret_boxes_unopened}
					onClose={handleModalClose}
					onSuccess={handleModalSuccess}
				/>
			)}
			<div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
				<StatsOverview stats={stats} onOpenSecretBox={handleOpenSecretBox} isOpeningBox={false} />
				<TopSunnerList sunners={topSunners} />
			</div>
		</>
	);
}
