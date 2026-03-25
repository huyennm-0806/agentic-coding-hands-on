import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useCountdown } from './use-countdown';

describe('useCountdown', () => {
	beforeEach(() => {
		vi.useFakeTimers();
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('returns correct days/hours/minutes for a target in the future', () => {
		const now = new Date('2026-03-10T00:00:00.000Z').getTime();
		vi.setSystemTime(now);

		// Target: 2 days, 3 hours, 30 minutes from now
		const target = new Date(now + (2 * 24 * 60 + 3 * 60 + 30) * 60 * 1000).toISOString();
		const { result } = renderHook(() => useCountdown(target));

		expect(result.current.days).toBe(2);
		expect(result.current.hours).toBe(3);
		expect(result.current.minutes).toBe(30);
		expect(result.current.isStarted).toBe(false);
	});

	it('returns all zeros and isStarted=true for a target in the past', () => {
		const now = new Date('2026-03-10T00:00:00.000Z').getTime();
		vi.setSystemTime(now);

		const past = new Date(now - 1000).toISOString();
		const { result } = renderHook(() => useCountdown(past));

		expect(result.current.days).toBe(0);
		expect(result.current.hours).toBe(0);
		expect(result.current.minutes).toBe(0);
		expect(result.current.isStarted).toBe(true);
	});

	it('returns all zeros and isStarted=true for an invalid string', () => {
		const { result } = renderHook(() => useCountdown('not-a-date'));

		expect(result.current.days).toBe(0);
		expect(result.current.hours).toBe(0);
		expect(result.current.minutes).toBe(0);
		expect(result.current.isStarted).toBe(true);
	});

	it('does not throw for an empty string', () => {
		const { result } = renderHook(() => useCountdown(''));

		expect(result.current.days).toBe(0);
		expect(result.current.isStarted).toBe(true);
	});

	it('updates countdown after 1 second interval', () => {
		const now = new Date('2026-03-10T00:00:00.000Z').getTime();
		vi.setSystemTime(now);

		// Target: 10 minutes from now
		const target = new Date(now + 10 * 60 * 1000).toISOString();
		const { result } = renderHook(() => useCountdown(target));

		expect(result.current.minutes).toBe(10);

		// Advance time by 60 seconds (60 × 1s ticks)
		act(() => {
			vi.advanceTimersByTime(60_000);
		});

		expect(result.current.minutes).toBe(9);
	});

	it('clamps days at 99 when target is more than 99 days away', () => {
		const now = new Date('2026-03-10T00:00:00.000Z').getTime();
		vi.setSystemTime(now);

		// Target: 150 days from now
		const target = new Date(now + 150 * 24 * 60 * 60 * 1000).toISOString();
		const { result } = renderHook(() => useCountdown(target));

		expect(result.current.days).toBe(99);
		expect(result.current.isStarted).toBe(false);
	});

	it('returns exactly 99 days when target is 99 days away', () => {
		const now = new Date('2026-03-10T00:00:00.000Z').getTime();
		vi.setSystemTime(now);

		const target = new Date(now + 99 * 24 * 60 * 60 * 1000).toISOString();
		const { result } = renderHook(() => useCountdown(target));

		expect(result.current.days).toBe(99);
	});
});
