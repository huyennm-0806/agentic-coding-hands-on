'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { toast } from 'sonner';

import { useI18n } from '@/libs/i18n';
import KudoCard from '@/features/kudos/components/KudoCard';
import { useKudosFeed } from '@/features/kudos/hooks/useKudosFeed';
import { useHeartKudo } from '@/features/kudos/hooks/useHeartKudo';

export default function AllKudosSection(): React.ReactElement {
	const { t } = useI18n();
	const { kudos, isLoading, hasMore, loadMore, updateKudo, error, refetch } = useKudosFeed();
	const sentinelRef = useRef<HTMLDivElement>(null);

	const handleHeartUpdate = useCallback(
		(id: number, hearted: boolean, newCount: number) => {
			updateKudo(id, { is_hearted_by_me: hearted, heart_count: newCount });
		},
		[updateKudo],
	);

	const { toggleHeart } = useHeartKudo(handleHeartUpdate);

	const handleHeart = useCallback(
		(id: number) => {
			const kudo = kudos.find((k) => k.id === id);
			if (!kudo) return;
			toggleHeart(id, kudo.is_hearted_by_me, kudo.heart_count);
		},
		[kudos, toggleHeart],
	);

	const handleCopyLink = useCallback(
		(id: number) => {
			const url = `${window.location.origin}/kudos/${id}`;
			navigator.clipboard.writeText(url).then(() => {
				toast(t('kudosLive.card.copiedToast'));
			});
		},
		[t],
	);

	// IntersectionObserver for infinite scroll
	useEffect(() => {
		const sentinel = sentinelRef.current;
		if (!sentinel) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && hasMore && !isLoading) {
					loadMore();
				}
			},
			{ threshold: 0 },
		);

		observer.observe(sentinel);
		return () => observer.disconnect();
	}, [hasMore, isLoading, loadMore]);

	const isEmpty = !isLoading && kudos.length === 0;

	return (
		<section aria-label="All Kudos">
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: 24,
				}}
			>
				{kudos.map((kudo) => (
					<KudoCard
						key={kudo.id}
						kudo={kudo}
						variant="feed"
						onHeart={handleHeart}
						onCopyLink={handleCopyLink}
					/>
				))}
			</div>

			{isLoading && (
				<div
					style={{
						display: 'flex',
						flexDirection: 'column',
						gap: 24,
						marginTop: 24,
					}}
				>
					{[0, 1, 2].map((i) => (
						<div
							key={i}
							className="animate-pulse"
							style={{
								width: '100%',
								height: 200,
								background: '#1A2530',
								borderRadius: 8,
							}}
						/>
					))}
				</div>
			)}

			{error && !isLoading && (
				<div
					style={{
						textAlign: 'center',
						color: 'rgba(255,255,255,0.5)',
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontSize: 14,
						padding: 40,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						gap: 12,
					}}
				>
					<span>{error}</span>
					<button
						type="button"
						onClick={refetch}
						style={{
							background: '#FFEA9E',
							color: '#00101A',
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							fontWeight: 700,
							fontSize: 14,
							padding: '8px 16px',
							borderRadius: 4,
							border: 'none',
							cursor: 'pointer',
						}}
					>
						{t('error.retry')}
					</button>
				</div>
			)}

			{isEmpty && (
				<p
					style={{
						textAlign: 'center',
						color: 'rgba(255,255,255,0.6)',
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						marginTop: 24,
					}}
				>
					{t('kudosLive.emptyState')}
				</p>
			)}

			{/* Sentinel for infinite scroll */}
			<div ref={sentinelRef} style={{ height: 1 }} />
		</section>
	);
}
