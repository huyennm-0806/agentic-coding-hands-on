import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Mock the useCountdown hook to control output in tests
vi.mock('@/features/homepage/hooks/use-countdown', () => ({
	useCountdown: vi.fn(),
}));

import { useCountdown } from '@/features/homepage/hooks/use-countdown';
import CountdownTimer from './CountdownTimer';

describe('CountdownTimer', () => {
	it('renders 3 countdown units: DAYS, HOURS, MINUTES', () => {
		vi.mocked(useCountdown).mockReturnValue({ days: 5, hours: 3, minutes: 30, isStarted: false });

		render(<CountdownTimer targetDatetime="2026-12-26T18:30:00.000Z" />);

		expect(screen.getByText('DAYS')).toBeTruthy();
		expect(screen.getByText('HOURS')).toBeTruthy();
		expect(screen.getByText('MINUTES')).toBeTruthy();
	});

	it('shows "Coming soon" when isStarted is false', () => {
		vi.mocked(useCountdown).mockReturnValue({ days: 5, hours: 3, minutes: 30, isStarted: false });

		render(<CountdownTimer targetDatetime="2026-12-26T18:30:00.000Z" />);

		expect(screen.getByText('Coming soon')).toBeTruthy();
	});

	it('hides "Coming soon" when isStarted is true', () => {
		vi.mocked(useCountdown).mockReturnValue({ days: 0, hours: 0, minutes: 0, isStarted: true });

		render(<CountdownTimer targetDatetime="2025-01-01T00:00:00.000Z" />);

		expect(screen.queryByText('Coming soon')).toBeNull();
	});

	it('has aria-live="polite" wrapper', () => {
		vi.mocked(useCountdown).mockReturnValue({ days: 1, hours: 2, minutes: 3, isStarted: false });

		render(<CountdownTimer targetDatetime="2026-12-26T18:30:00.000Z" />);

		const liveRegion = document.querySelector('[aria-live="polite"]');
		expect(liveRegion).not.toBeNull();
	});
});
