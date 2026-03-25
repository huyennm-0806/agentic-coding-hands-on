import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { AwardCategory } from '@/features/homepage/types';

// Mock i18n
vi.mock('@/libs/i18n', () => ({
	useI18n: () => ({
		locale: 'vi',
		setLocale: vi.fn(),
		t: (key: string) => {
			const translations: Record<string, string> = {
				'awards.caption': 'Sun* annual awards 2025',
				'awards.heading': 'Hệ thống giải thưởng',
				'awards.subtitle': 'Các hạng mục sẽ được trao giải theo TOP những người xuất sắc nhất.',
				'awards.emptyState': 'Chưa có hạng mục giải thưởng.',
			};
			return translations[key] ?? key;
		},
	}),
}));

// Mock AwardCard to avoid deep rendering complexity
vi.mock('./AwardCard', () => ({
	default: ({ award }: { award: AwardCategory }) => (
		<div data-testid="award-card">{award.name}</div>
	),
}));

import AwardsSection from './AwardsSection';

const MOCK_AWARDS: AwardCategory[] = [
	{ id: '1', slug: 'top-talent', name: 'Top Talent', description: 'Desc', imageUrl: '/img.jpg', order: 1, count: 10, countUnit: 'Đơn vị', prizeValue: '7.000.000 VNĐ' },
	{ id: '2', slug: 'top-project', name: 'Top Project', description: 'Desc', imageUrl: '/img.jpg', order: 2, count: 2, countUnit: 'Tập thể', prizeValue: '15.000.000 VNĐ' },
	{ id: '3', slug: 'top-project-leader', name: 'Top Project Leader', description: 'Desc', imageUrl: '/img.jpg', order: 3, count: 3, countUnit: 'Cá nhân', prizeValue: '7.000.000 VNĐ' },
	{ id: '4', slug: 'best-manager', name: 'Best Manager', description: 'Desc', imageUrl: '/img.jpg', order: 4, count: 1, countUnit: 'Cá nhân', prizeValue: '10.000.000 VNĐ' },
	{ id: '5', slug: 'signature-2025-creator', name: 'Signature 2025 - Creator', description: 'Desc', imageUrl: '/img.jpg', order: 5, count: 1, countUnit: 'Cá nhân / Tập thể', prizeValue: '5.000.000 VNĐ', prizeValueTeam: '8.000.000 VNĐ' },
	{ id: '6', slug: 'mvp', name: 'MVP', description: 'Desc', imageUrl: '/img.jpg', order: 6, count: 1, countUnit: 'Cá nhân', prizeValue: '15.000.000 VNĐ' },
];

describe('AwardsSection', () => {
	it('renders 6 award cards with mock data', () => {
		render(<AwardsSection awards={MOCK_AWARDS} />);
		const cards = screen.getAllByTestId('award-card');
		expect(cards).toHaveLength(6);
	});

	it('renders empty state message when awards array is empty', () => {
		render(<AwardsSection awards={[]} />);
		expect(screen.getByText('Chưa có hạng mục giải thưởng.')).toBeTruthy();
	});

	it('renders section heading "Hệ thống giải thưởng"', () => {
		render(<AwardsSection awards={MOCK_AWARDS} />);
		expect(screen.getByText('Hệ thống giải thưởng')).toBeTruthy();
	});

	it('renders caption "Sun* annual awards 2025"', () => {
		render(<AwardsSection awards={MOCK_AWARDS} />);
		expect(screen.getByText('Sun* annual awards 2025')).toBeTruthy();
	});
});
