'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

import { createClient } from '@supabase/supabase-js';

import type { SpotlightData, SpotlightActivityEvent } from '@/features/kudos/types/live-board';
import { MAX_ACTIVITY_LOG_ITEMS } from '@/features/kudos/constants';

type UseSpotlightResult = {
	data: SpotlightData | null;
	activityLog: SpotlightActivityEvent[];
	isLoading: boolean;
	error: string | null;
	isConnected: boolean;
	refetch: () => void;
};

export function useSpotlight(): UseSpotlightResult {
	const [data, setData] = useState<SpotlightData | null>(null);
	const [activityLog, setActivityLog] = useState<SpotlightActivityEvent[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [isConnected, setIsConnected] = useState(false);
	/** Bump to re-fetch graph data without recreating the channel. */
	const [fetchTrigger, setFetchTrigger] = useState(0);
	const channelRef = useRef<ReturnType<ReturnType<typeof createClient>['channel']> | null>(null);

	const refetch = useCallback(() => {
		setFetchTrigger((c) => c + 1);
	}, []);

	/** Effect 1: fetch spotlight graph whenever fetchTrigger increments. */
	useEffect(() => {
		let cancelled = false;
		setIsLoading(true);
		setError(null);

		fetch('/api/kudos/spotlight')
			.then((res) => {
				if (!res.ok) throw new Error('Failed to fetch spotlight data');
				return res.json() as Promise<SpotlightData>;
			})
			.then((json) => {
				if (!cancelled) setData(json);
			})
			.catch((err: unknown) => {
				if (!cancelled) setError(err instanceof Error ? err.message : 'Unknown error');
			})
			.finally(() => {
				if (!cancelled) setIsLoading(false);
			});

		return () => {
			cancelled = true;
		};
	}, [fetchTrigger]);

	/** Effect 2: Supabase realtime subscription — runs once on mount. */
	useEffect(() => {
		const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
		const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
		if (!supabaseUrl || !supabaseKey) return;

		const supabase = createClient(supabaseUrl, supabaseKey);
		const channel = supabase
			.channel('kudos-realtime')
			.on(
				'postgres_changes',
				{ event: 'INSERT', schema: 'public', table: 'kudos' },
				(payload) => {
					const newRecord = payload.new as Record<string, unknown>;

					const event: SpotlightActivityEvent = {
						timestamp: new Date().toISOString(),
						message: '',
						sender_id: Number(newRecord.sender_id ?? 0),
						receiver_id: Number(newRecord.receiver_id ?? 0),
					};

					setActivityLog((prev) => [event, ...prev].slice(0, MAX_ACTIVITY_LOG_ITEMS));

					// Re-fetch graph so nodes/edges/total reflect the new kudo.
					setFetchTrigger((c) => c + 1);
				},
			)
			.subscribe((status) => {
				setIsConnected(status === 'SUBSCRIBED');
			});

		channelRef.current = channel;

		return () => {
			channel.unsubscribe();
			channelRef.current = null;
		};
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	return { data, activityLog, isLoading, error, isConnected, refetch };
}
