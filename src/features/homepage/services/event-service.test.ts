import { describe, expect, it, vi } from 'vitest';

import { parseTargetDatetime } from './event-service';

// Suppress stdout writes in tests
vi.spyOn(process.stdout, 'write').mockImplementation(() => true);

describe('parseTargetDatetime', () => {
	it('returns a valid ISO-8601 string unchanged', () => {
		const iso = '2025-12-26T18:30:00.000Z';
		expect(parseTargetDatetime(iso)).toBe(iso);
	});

	it('returns an empty string for an invalid date string', () => {
		expect(parseTargetDatetime('not-a-date')).toBe('');
	});

	it('returns an empty string for undefined', () => {
		expect(parseTargetDatetime(undefined)).toBe('');
	});

	it('returns an empty string for an empty string', () => {
		expect(parseTargetDatetime('')).toBe('');
	});

	it('logs a structured warning when value is missing', () => {
		const writeSpy = vi.mocked(process.stdout.write);
		writeSpy.mockClear();

		parseTargetDatetime(undefined);

		expect(writeSpy).toHaveBeenCalled();
		const callArg = writeSpy.mock.calls[0]?.[0];
		if (typeof callArg === 'string') {
			const parsed: unknown = JSON.parse(callArg.trim());
			expect(parsed).toMatchObject({ level: 'warn' });
		}
	});
});
