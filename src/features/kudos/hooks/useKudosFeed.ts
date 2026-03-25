'use client';

import { useState, useEffect, useCallback } from 'react';

import type { KudoDisplay, PaginatedResponse } from '@/features/kudos/types/live-board';
import { KUDOS_FEED_PAGE_SIZE } from '@/features/kudos/constants';

type UseKudosFeedResult = {
	kudos: KudoDisplay[];
	isLoading: boolean;
	hasMore: boolean;
	error: string | null;
	loadMore: () => void;
	updateKudo: (id: number, partial: Partial<KudoDisplay>) => void;
	refetch: () => void;
};

export function useKudosFeed(): UseKudosFeedResult {
	const [kudos, setKudos] = useState<KudoDisplay[]>([]);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const fetchPage = useCallback(async (pageNum: number) => {
		setIsLoading(true);
		setError(null);

		try {
			const params = new URLSearchParams();
			params.set('page', String(pageNum));
			params.set('limit', String(KUDOS_FEED_PAGE_SIZE));

			const res = await fetch(`/api/kudos?${params.toString()}`);
			if (!res.ok) throw new Error('Failed to fetch kudos feed');
			const data = (await res.json()) as PaginatedResponse<KudoDisplay>;

			setKudos((prev) => (pageNum === 1 ? data.data : [...prev, ...data.data]));
			setTotalPages(data.total_pages);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Unknown error');
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchPage(1);
	}, [fetchPage]);

	useEffect(() => {
		if (page > 1) {
			fetchPage(page);
		}
	}, [page, fetchPage]);

	const loadMore = useCallback(() => {
		if (!isLoading && page < totalPages) {
			setPage((p) => p + 1);
		}
	}, [isLoading, page, totalPages]);

	const updateKudo = useCallback((id: number, partial: Partial<KudoDisplay>) => {
		setKudos((prev) =>
			prev.map((k) => (k.id === id ? { ...k, ...partial } : k)),
		);
	}, []);

	const refetch = useCallback(() => {
		fetchPage(page);
	}, [fetchPage, page]);

	return {
		kudos,
		isLoading,
		hasMore: page < totalPages,
		error,
		loadMore,
		updateKudo,
		refetch,
	};
}
