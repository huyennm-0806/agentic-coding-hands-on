import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

// Mock Supabase middleware client
vi.mock('@/libs/supabase/middleware', () => ({
	createClient: vi.fn(() => ({
		supabase: {
			auth: {
				getUser: vi.fn().mockResolvedValue({ data: { user: null } }),
			},
		},
		supabaseResponse: new Response(null, { status: 200 }),
	})),
}));

import { middleware } from '../middleware';

function createRequest(path: string): NextRequest {
	return new NextRequest(new URL(path, 'http://localhost:3000'));
}

describe('middleware — prelaunch gating', () => {
	beforeEach(() => {
		vi.unstubAllEnvs();
	});

	it('redirects / → /countdown when env var is future datetime', async () => {
		const future = new Date(Date.now() + 86_400_000).toISOString();
		vi.stubEnv('SAA_EVENT_TARGET_DATETIME', future);

		const response = await middleware(createRequest('/'));

		expect(response.status).toBe(307);
		expect(new URL(response.headers.get('location')!).pathname).toBe('/countdown');
	});

	it('redirects /countdown → / when env var is past datetime', async () => {
		const past = new Date(Date.now() - 86_400_000).toISOString();
		vi.stubEnv('SAA_EVENT_TARGET_DATETIME', past);

		const response = await middleware(createRequest('/countdown'));

		expect(response.status).toBe(307);
		expect(new URL(response.headers.get('location')!).pathname).toBe('/');
	});

	it('does NOT redirect /api/event/config during prelaunch', async () => {
		const future = new Date(Date.now() + 86_400_000).toISOString();
		vi.stubEnv('SAA_EVENT_TARGET_DATETIME', future);

		const response = await middleware(createRequest('/api/event/config'));

		expect(response.status).not.toBe(307);
	});

	it('does NOT redirect /login during prelaunch', async () => {
		const future = new Date(Date.now() + 86_400_000).toISOString();
		vi.stubEnv('SAA_EVENT_TARGET_DATETIME', future);

		const response = await middleware(createRequest('/login'));

		expect(response.status).not.toBe(307);
	});

	it('does NOT redirect /auth/callback during prelaunch', async () => {
		const future = new Date(Date.now() + 86_400_000).toISOString();
		vi.stubEnv('SAA_EVENT_TARGET_DATETIME', future);

		const response = await middleware(createRequest('/auth/callback'));

		expect(response.status).not.toBe(307);
	});

	it('skips prelaunch logic when env var is empty', async () => {
		vi.stubEnv('SAA_EVENT_TARGET_DATETIME', '');

		const response = await middleware(createRequest('/'));

		// Should not redirect — falls through to auth logic
		expect(response.status).not.toBe(307);
	});

	it('skips prelaunch logic when env var is invalid date', async () => {
		vi.stubEnv('SAA_EVENT_TARGET_DATETIME', 'not-a-date');

		const response = await middleware(createRequest('/'));

		expect(response.status).not.toBe(307);
	});
});
