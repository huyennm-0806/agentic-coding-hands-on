import type { EventConfig } from '@/features/homepage/types';

const MOCK_EVENT_CONFIG: EventConfig = {
	targetDatetime: '',
	eventDate: '26/12/2025',
	eventTime: '18h30',
	eventVenue: 'Âu Cơ Art Center',
	livestreamNote: 'Tường thuật trực tiếp tại Group Facebook Sun* Family',
};

/**
 * Validates and returns an ISO-8601 datetime string.
 * Returns an empty string with a server-side warning if invalid or missing.
 */
export function parseTargetDatetime(raw: string | undefined): string {
	if (!raw) {
		// Server-side structured warning — not console.log
		process.stdout.write(
			JSON.stringify({
				level: 'warn',
				message: 'SAA_EVENT_TARGET_DATETIME is not set or empty',
				timestamp: new Date().toISOString(),
			}) + '\n',
		);
		return '';
	}

	const parsed = new Date(raw);
	if (isNaN(parsed.getTime())) {
		process.stdout.write(
			JSON.stringify({
				level: 'warn',
				message: `SAA_EVENT_TARGET_DATETIME is invalid: "${raw}"`,
				timestamp: new Date().toISOString(),
			}) + '\n',
		);
		return '';
	}

	return raw;
}

/** Returns event configuration with mock display strings. */
export function fetchEventConfig(targetDatetime?: string): EventConfig {
	return {
		...MOCK_EVENT_CONFIG,
		targetDatetime: targetDatetime ?? MOCK_EVENT_CONFIG.targetDatetime,
	};
}
