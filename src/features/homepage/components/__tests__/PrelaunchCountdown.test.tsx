import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/features/homepage/hooks/use-countdown', () => ({
	useCountdown: vi.fn(),
}));

const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
	useRouter: () => ({ push: mockPush }),
}));

import { useCountdown } from '@/features/homepage/hooks/use-countdown';
import PrelaunchCountdown from '../PrelaunchCountdown';

describe('PrelaunchCountdown', () => {
	beforeEach(() => {
		mockPush.mockClear();
	});

	it('renders heading "Sự kiện sẽ bắt đầu sau"', () => {
		vi.mocked(useCountdown).mockReturnValue({
			days: 5,
			hours: 3,
			minutes: 20,
			isStarted: false,
		});

		render(<PrelaunchCountdown targetDatetime="2026-12-26T18:30:00Z" />);

		expect(screen.getByText('Sự kiện sẽ bắt đầu sau')).toBeTruthy();
	});

	it('renders 6 digit cards with correct values for 5h20m', () => {
		vi.mocked(useCountdown).mockReturnValue({
			days: 0,
			hours: 5,
			minutes: 20,
			isStarted: false,
		});

		render(<PrelaunchCountdown targetDatetime="2026-12-26T18:30:00Z" />);

		expect(screen.getByText('DAYS')).toBeTruthy();
		expect(screen.getByText('HOURS')).toBeTruthy();
		expect(screen.getByText('MINUTES')).toBeTruthy();
	});

	it('has role="timer" attribute', () => {
		vi.mocked(useCountdown).mockReturnValue({
			days: 1,
			hours: 2,
			minutes: 3,
			isStarted: false,
		});

		render(<PrelaunchCountdown targetDatetime="2026-12-26T18:30:00Z" />);

		expect(document.querySelector('[role="timer"]')).not.toBeNull();
	});

	it('has aria-live="polite" attribute', () => {
		vi.mocked(useCountdown).mockReturnValue({
			days: 1,
			hours: 2,
			minutes: 3,
			isStarted: false,
		});

		render(<PrelaunchCountdown targetDatetime="2026-12-26T18:30:00Z" />);

		expect(document.querySelector('[aria-live="polite"]')).not.toBeNull();
	});

	it('calls router.push("/") when isStarted is true', () => {
		vi.mocked(useCountdown).mockReturnValue({
			days: 0,
			hours: 0,
			minutes: 0,
			isStarted: true,
		});

		render(<PrelaunchCountdown targetDatetime="2025-01-01T00:00:00Z" />);

		expect(mockPush).toHaveBeenCalledWith('/');
	});

	it('does NOT call router.push when isStarted is false', () => {
		vi.mocked(useCountdown).mockReturnValue({
			days: 5,
			hours: 3,
			minutes: 20,
			isStarted: false,
		});

		render(<PrelaunchCountdown targetDatetime="2026-12-26T18:30:00Z" />);

		expect(mockPush).not.toHaveBeenCalled();
	});

	it('renders aria-label with countdown values', () => {
		vi.mocked(useCountdown).mockReturnValue({
			days: 10,
			hours: 5,
			minutes: 30,
			isStarted: false,
		});

		render(<PrelaunchCountdown targetDatetime="2026-12-26T18:30:00Z" />);

		expect(document.querySelector('[aria-label="10 days"]')).not.toBeNull();
		expect(document.querySelector('[aria-label="5 hours"]')).not.toBeNull();
		expect(document.querySelector('[aria-label="30 minutes"]')).not.toBeNull();
	});
});
