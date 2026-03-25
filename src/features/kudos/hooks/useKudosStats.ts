'use client';

import { useState, useEffect, useCallback } from 'react';

import type { UserStats } from '@/features/kudos/types/live-board';

type UseKudosStatsResult = {
	stats: UserStats | null;
	isLoading: boolean;
	error: string | null;
	refetch: () => void;
};

export function useKudosStats(): UseKudosStatsResult {
	const [stats, setStats] = useState<UserStats | null>(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [fetchCount, setFetchCount] = useState(0);

	const fetchStats = useCallback(async () => {
		setIsLoading(true);
		setError(null);

		try {
			const res = await fetch('/api/kudos/stats');
			if (!res.ok) throw new Error('Failed to fetch kudos stats');
			const data = await res.json() as UserStats;
			setStats(data);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Unknown error');
		} finally {
			setIsLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchStats();
	}, [fetchStats, fetchCount]);

	const refetch = useCallback(() => {
		setFetchCount((c) => c + 1);
	}, []);

	return { stats, isLoading, error, refetch };
}
