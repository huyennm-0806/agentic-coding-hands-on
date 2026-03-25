import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AwardCategory } from '@/features/homepage/types';

import AwardDetailBlock from './AwardDetailBlock';

const baseAward: AwardCategory = {
	id: '1',
	slug: 'top-talent',
	name: 'Top Talent',
	description: 'Vinh danh những cá nhân xuất sắc nhất.',
	imageUrl: '/assets/homepage/awards/top-talent.jpg',
	order: 1,
	count: 10,
	countUnit: 'Đơn vị',
	prizeValue: '7.000.000 VNĐ',
};

const signatureAward: AwardCategory = {
	id: '5',
	slug: 'signature-2025-creator',
	name: 'Signature 2025 - Creator',
	description: 'Tôn vinh những cá nhân sáng tạo.',
	imageUrl: '/assets/homepage/awards/signature-2025-creator.jpg',
	order: 5,
	count: 1,
	countUnit: 'Cá nhân / Tập thể',
	prizeValue: '5.000.000 VNĐ',
	prizeValueTeam: '8.000.000 VNĐ',
};

describe('AwardDetailBlock', () => {
	it('renders award name', () => {
		render(<AwardDetailBlock award={baseAward} />);
		expect(screen.getByRole('heading', { level: 2 })).toBeTruthy();
		expect(screen.getByText('Top Talent')).toBeTruthy();
	});

	it('renders award description', () => {
		render(<AwardDetailBlock award={baseAward} />);
		expect(screen.getByText('Vinh danh những cá nhân xuất sắc nhất.')).toBeTruthy();
	});

	it('renders count with padStart(2) formatting', () => {
		render(<AwardDetailBlock award={baseAward} />);
		expect(screen.getByText('10')).toBeTruthy();
	});

	it('renders single-digit count zero-padded as "01"', () => {
		const award = { ...baseAward, count: 1 };
		render(<AwardDetailBlock award={award} />);
		expect(screen.getByText('01')).toBeTruthy();
	});

	it('renders countUnit', () => {
		render(<AwardDetailBlock award={baseAward} />);
		expect(screen.getByText('Đơn vị')).toBeTruthy();
	});

	it('renders prizeValue', () => {
		render(<AwardDetailBlock award={baseAward} />);
		expect(screen.getByText('7.000.000 VNĐ')).toBeTruthy();
	});

	it('renders prizeValueTeam when present', () => {
		render(<AwardDetailBlock award={signatureAward} />);
		expect(screen.getByText('5.000.000 VNĐ')).toBeTruthy();
		expect(screen.getByText('8.000.000 VNĐ')).toBeTruthy();
	});

	it('renders "Hoặc" separator for dual prize values', () => {
		render(<AwardDetailBlock award={signatureAward} />);
		expect(screen.getByText('Hoặc')).toBeTruthy();
	});

	it('does NOT render prizeValueTeam when absent', () => {
		render(<AwardDetailBlock award={baseAward} />);
		expect(screen.queryByText('Hoặc')).toBeNull();
	});

	it('sets section id to award slug', () => {
		render(<AwardDetailBlock award={baseAward} />);
		const section = document.getElementById('top-talent');
		expect(section).toBeTruthy();
		expect(section?.tagName).toBe('SECTION');
	});

	it('h2 has id matching award-title-{slug}', () => {
		render(<AwardDetailBlock award={baseAward} />);
		const heading = document.getElementById('award-title-top-talent');
		expect(heading).toBeTruthy();
		expect(heading?.tagName).toBe('H2');
	});
});
