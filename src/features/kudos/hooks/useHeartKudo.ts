'use client';

import { useCallback, useRef } from 'react';

type OnUpdateFn = (id: number, hearted: boolean, newCount: number) => void;

type UseHeartKudoResult = {
	toggleHeart: (kudoId: number, currentHearted: boolean, currentCount: number) => void;
};

export function useHeartKudo(onUpdate: OnUpdateFn): UseHeartKudoResult {
	const pendingRef = useRef<Set<number>>(new Set());

	const toggleHeart = useCallback(
		(kudoId: number, currentHearted: boolean, currentCount: number) => {
			if (pendingRef.current.has(kudoId)) return;

			pendingRef.current.add(kudoId);

			const newHearted = !currentHearted;
			const newCount = newHearted ? currentCount + 1 : Math.max(0, currentCount - 1);

			// Optimistic update
			onUpdate(kudoId, newHearted, newCount);

			fetch(`/api/kudos/${kudoId}/heart`, { method: 'POST' })
				.then(async (res) => {
					if (!res.ok) throw new Error('Failed to toggle heart');
					const data: { hearted: boolean; heart_count: number } = await res.json();
					onUpdate(kudoId, data.hearted, data.heart_count);
				})
				.catch(() => {
					// Revert on error
					onUpdate(kudoId, currentHearted, currentCount);
				})
				.finally(() => {
					pendingRef.current.delete(kudoId);
				});
		},
		[onUpdate],
	);

	return { toggleHeart };
}
