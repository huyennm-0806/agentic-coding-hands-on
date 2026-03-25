import { describe, expect, it } from 'vitest';

import { fetchAwardCategories } from './award-service';

describe('fetchAwardCategories', () => {
	it('returns exactly 6 award categories', () => {
		const awards = fetchAwardCategories();
		expect(awards).toHaveLength(6);
	});

	it('all awards have count, countUnit, and prizeValue', () => {
		const awards = fetchAwardCategories();
		for (const award of awards) {
			expect(typeof award.count).toBe('number');
			expect(typeof award.countUnit).toBe('string');
			expect(award.countUnit.length).toBeGreaterThan(0);
			expect(typeof award.prizeValue).toBe('string');
			expect(award.prizeValue.length).toBeGreaterThan(0);
		}
	});

	it('Signature 2025 has prizeValueTeam of "8.000.000 VNĐ"', () => {
		const awards = fetchAwardCategories();
		const signature = awards.find((a) => a.slug === 'signature-2025-creator');
		expect(signature).toBeDefined();
		expect(signature?.prizeValueTeam).toBe('8.000.000 VNĐ');
	});

	it('all other awards have prizeValueTeam undefined', () => {
		const awards = fetchAwardCategories();
		const others = awards.filter((a) => a.slug !== 'signature-2025-creator');
		for (const award of others) {
			expect(award.prizeValueTeam).toBeUndefined();
		}
	});

	it('awards are returned in order (1 through 6)', () => {
		const awards = fetchAwardCategories();
		const orders = awards.map((a) => a.order);
		expect(orders).toEqual([1, 2, 3, 4, 5, 6]);
	});

	it('Top Talent has count 10 and countUnit "Cá nhân"', () => {
		const awards = fetchAwardCategories();
		const topTalent = awards.find((a) => a.slug === 'top-talent');
		expect(topTalent?.count).toBe(10);
		expect(topTalent?.countUnit).toBe('Cá nhân');
		expect(topTalent?.prizeValue).toBe('7.000.000 VNĐ');
	});

	it('MVP has count 1 and prizeValue "15.000.000 VNĐ"', () => {
		const awards = fetchAwardCategories();
		const mvp = awards.find((a) => a.slug === 'mvp');
		expect(mvp?.count).toBe(1);
		expect(mvp?.prizeValue).toBe('15.000.000 VNĐ');
	});
});
