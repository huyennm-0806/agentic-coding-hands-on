'use client';

import React, { useEffect, useState } from 'react';

import { useI18n } from '@/libs/i18n';
import type { DepartmentItem } from '@/features/kudos/types/live-board';
import { useHighlightKudos } from '@/features/kudos/hooks/useHighlightKudos';
import SectionHeader from '@/features/kudos/components/SectionHeader';
import HashtagFilter from '@/features/kudos/components/HashtagFilter';
import DepartmentFilter from '@/features/kudos/components/DepartmentFilter';
import HighlightCarousel from '@/features/kudos/components/HighlightCarousel';

/**
 * HIGHLIGHT KUDOS section — carousel with hashtag + department filters.
 */
export default function HighlightSection(): React.ReactElement {
	const { t } = useI18n();
	const {
		kudos,
		currentPage,
		totalPages,
		isLoading,
		error,
		selectedHashtagId,
		selectedDepartmentId,
		setSelectedHashtagId,
		setSelectedDepartmentId,
		prevPage,
		nextPage,
		refetch,
	} = useHighlightKudos();

	const [departments, setDepartments] = useState<DepartmentItem[]>([]);

	useEffect(() => {
		fetch('/api/departments')
			.then((res) => res.json() as Promise<{ data?: DepartmentItem[] }>)
			.then((data) => setDepartments(data.data ?? []))
			.catch(() => {});
	}, []);

	const handleCopyLink = (id: number): void => {
		const url = `${window.location.origin}/kudos/${id}`;
		navigator.clipboard.writeText(url).catch(() => {});
	};

	return (
		<section aria-label="Highlight Kudos">
			{/* Header row: title + filters */}
			<div style={{ marginBottom: 32 }}>
				<SectionHeader
					caption={t('kudosLive.sectionCaption')}
					title={t('kudosLive.highlight.title')}
				>
					<div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
						<HashtagFilter
							selected={selectedHashtagId}
							onSelect={setSelectedHashtagId}
						/>
						<DepartmentFilter
							selected={selectedDepartmentId}
							onSelect={setSelectedDepartmentId}
							departments={departments}
						/>
					</div>
				</SectionHeader>
			</div>

			{/* Carousel */}
			{isLoading ? (
				<div
					style={{
						display: 'flex',
						gap: 24,
						justifyContent: 'center',
						alignItems: 'center',
						minHeight: 420,
					}}
				>
					{[0, 1, 2].map((i) => (
						<div
							key={i}
							className="animate-pulse"
							style={{
								width: 336,
								height: 400,
								background: '#1A2530',
								borderRadius: 8,
								flexShrink: 0,
							}}
						/>
					))}
				</div>
			) : error ? (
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
			) : kudos.length === 0 ? (
				<div
					style={{
						textAlign: 'center',
						color: 'rgba(255,255,255,0.5)',
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontSize: 14,
						padding: 40,
					}}
				>
					{selectedHashtagId
						? t('kudosLive.filterEmptyHashtag')
						: selectedDepartmentId
							? t('kudosLive.filterEmptyDept')
							: t('kudosLive.emptyState')}
				</div>
			) : (
				<HighlightCarousel
					kudos={kudos}
					currentPage={currentPage}
					totalPages={totalPages}
					onPrevPage={prevPage}
					onNextPage={nextPage}
					onCopyLink={handleCopyLink}
				/>
			)}
		</section>
	);
}
