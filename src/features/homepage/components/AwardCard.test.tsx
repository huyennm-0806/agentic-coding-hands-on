import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AwardCategory } from '@/features/homepage/types';

import AwardCard from './AwardCard';

const mockAward: AwardCategory = {
	id: '1',
	slug: 'top-talent',
	name: 'Top Talent',
	description: 'Vinh danh những cá nhân xuất sắc nhất với năng lực vượt trội.',
	imageUrl: '/assets/homepage/awards/top-talent.jpg',
	order: 1,
	count: 10,
	countUnit: 'Đơn vị',
	prizeValue: '7.000.000 VNĐ',
};

describe('AwardCard', () => {
	it('renders the award name', () => {
		render(<AwardCard award={mockAward} />);
		expect(screen.getByText('Top Talent')).toBeTruthy();
	});

	it('renders "Chi tiết" link with correct href', () => {
		render(<AwardCard award={mockAward} />);
		const link = screen.getByRole('link', { name: /Xem chi tiết giải Top Talent/ });
		expect(link.getAttribute('href')).toBe('/awards-information#top-talent');
	});

	it('link has aria-label', () => {
		render(<AwardCard award={mockAward} />);
		const link = screen.getByRole('link', { name: /Xem chi tiết giải Top Talent/ });
		expect(link.getAttribute('aria-label')).toBe('Xem chi tiết giải Top Talent');
	});

	it('description element has line-clamp-2 class', () => {
		render(<AwardCard award={mockAward} />);
		const desc = screen.getByText(mockAward.description);
		expect(desc.className).toContain('line-clamp-2');
	});

	it('renders card with aria-label for the award', () => {
		render(<AwardCard award={mockAward} />);
		const article = screen.getByRole('article', { name: /Giải thưởng: Top Talent/ });
		expect(article).toBeTruthy();
	});
});
