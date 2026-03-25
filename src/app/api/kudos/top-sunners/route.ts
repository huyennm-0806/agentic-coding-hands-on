import { NextResponse } from 'next/server';

import { createServiceClient } from '@/libs/supabase/server';

/** GET /api/kudos/top-sunners — returns 10 most recent gift recipients. */
export async function GET(): Promise<NextResponse> {
	const adminClient = createServiceClient();

	const { data, error } = await adminClient
		.from('user_badges')
		.select(`
			opened_at,
			user:users(name, avatar_url),
			badge:badges(description)
		`)
		.not('opened_at', 'is', null)
		.order('opened_at', { ascending: false })
		.limit(10);

	if (error) {
		console.error('[top-sunners] Query failed:', error.message);
		return NextResponse.json({ error: 'Failed to fetch top sunners' }, { status: 500 });
	}

	const result = (data ?? []).map((row) => ({
		name: (row.user as unknown as { name: string; avatar_url: string })?.name ?? '',
		avatar_url: (row.user as unknown as { name: string; avatar_url: string })?.avatar_url ?? '',
		prize_description: (row.badge as unknown as { description: string })?.description ?? '',
	}));

	return NextResponse.json({ data: result });
}
