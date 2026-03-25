import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AwardCategory } from '@/features/homepage/types';

import AwardsNavMenu from './AwardsNavMenu';

const MOCK_AWARDS: AwardCategory[] = [
	{ id: '1', slug: 'top-talent', name: 'Top Talent', description: 'Desc', imageUrl: '/img.jpg', order: 1, count: 10, countUnit: 'Đơn vị', prizeValue: '7.000.000 VNĐ' },
	{ id: '2', slug: 'top-project', name: 'Top Project', description: 'Desc', imageUrl: '/img.jpg', order: 2, count: 2, countUnit: 'Tập thể', prizeValue: '15.000.000 VNĐ' },
	{ id: '3', slug: 'top-project-leader', name: 'Top Project Leader', description: 'Desc', imageUrl: '/img.jpg', order: 3, count: 3, countUnit: 'Cá nhân', prizeValue: '7.000.000 VNĐ' },
	{ id: '4', slug: 'best-manager', name: 'Best Manager', description: 'Desc', imageUrl: '/img.jpg', order: 4, count: 1, countUnit: 'Cá nhân', prizeValue: '10.000.000 VNĐ' },
	{ id: '5', slug: 'signature-2025-creator', name: 'Signature 2025 - Creator', description: 'Desc', imageUrl: '/img.jpg', order: 5, count: 1, countUnit: 'Cá nhân / Tập thể', prizeValue: '5.000.000 VNĐ', prizeValueTeam: '8.000.000 VNĐ' },
	{ id: '6', slug: 'mvp', name: 'MVP', description: 'Desc', imageUrl: '/img.jpg', order: 6, count: 1, countUnit: 'Cá nhân', prizeValue: '15.000.000 VNĐ' },
];

describe('AwardsNavMenu', () => {
	it('renders nav with correct aria-label', () => {
		render(<AwardsNavMenu awards={MOCK_AWARDS} />);
		expect(screen.getByRole('navigation', { name: 'Danh mục giải thưởng' })).toBeTruthy();
	});

	it('renders 6 anchor links', () => {
		render(<AwardsNavMenu awards={MOCK_AWARDS} />);
		const links = screen.getAllByRole('link');
		expect(links).toHaveLength(6);
	});

	it('each link has correct href matching slug', () => {
		render(<AwardsNavMenu awards={MOCK_AWARDS} />);
		const links = screen.getAllByRole('link');
		const hrefs = links.map((l) => l.getAttribute('href'));
		expect(hrefs).toContain('#top-talent');
		expect(hrefs).toContain('#mvp');
		expect(hrefs).toContain('#signature-2025-creator');
	});

	it('renders award names as link text', () => {
		render(<AwardsNavMenu awards={MOCK_AWARDS} />);
		expect(screen.getByText('Top Talent')).toBeTruthy();
		expect(screen.getByText('MVP')).toBeTruthy();
		expect(screen.getByText('Best Manager')).toBeTruthy();
	});

	it('no link has active border-bottom by default (none active)', () => {
		render(<AwardsNavMenu awards={MOCK_AWARDS} />);
		const links = screen.getAllByRole('link');
		for (const link of links) {
			const style = (link as HTMLElement).style.borderBottom;
			// default state: no active slug, so none should have gold border
			expect(style).not.toContain('#FFEA9E');
		}
	});
});
