'use client';

import { useEffect, useState } from 'react';

export type CountdownResult = {
	days: number;
	hours: number;
	minutes: number;
	isStarted: boolean;
};

const ZERO_RESULT: CountdownResult = { days: 0, hours: 0, minutes: 0, isStarted: true };
const UPDATE_INTERVAL_MS = 1_000;

function computeCountdown(targetDatetime: string): CountdownResult {
	if (!targetDatetime) return ZERO_RESULT;

	const target = new Date(targetDatetime).getTime();
	if (isNaN(target)) return ZERO_RESULT;

	const now = Date.now();
	const diffMs = target - now;

	if (diffMs <= 0) return ZERO_RESULT;

	const totalMinutes = Math.floor(diffMs / 60_000);
	const minutes = totalMinutes % 60;
	const totalHours = Math.floor(totalMinutes / 60);
	const hours = totalHours % 24;
	const days = Math.min(Math.floor(totalHours / 24), 99);

	return { days, hours, minutes, isStarted: false };
}

/**
 * Client-side countdown hook. Updates every second.
 * Returns zeros and isStarted=true when target is reached, invalid, or missing.
 * Days are clamped at 99 (max displayable with 2-digit cards).
 */
export function useCountdown(targetDatetime: string): CountdownResult {
	const [result, setResult] = useState<CountdownResult>(() =>
		computeCountdown(targetDatetime),
	);

	useEffect(() => {
		setResult(computeCountdown(targetDatetime));

		const interval = setInterval(() => {
			setResult(computeCountdown(targetDatetime));
		}, UPDATE_INTERVAL_MS);

		return () => clearInterval(interval);
	}, [targetDatetime]);

	return result;
}
