import { NextResponse } from 'next/server';

import { createServiceClient } from '@/libs/supabase/server';

/** GET /api/kudos/spotlight — graph data for Spotlight Board visualization. */
export async function GET(): Promise<NextResponse> {
	const adminClient = createServiceClient();

	// Total non-deleted kudos
	const { count: totalKudos, error: countError } = await adminClient
		.from('kudos')
		.select('*', { count: 'exact', head: true })
		.is('deleted_at', null);

	if (countError) {
		console.error('[spotlight] Count query failed:', countError.message);
		return NextResponse.json({ error: 'Failed to fetch total kudos' }, { status: 500 });
	}

	// Nodes: users who sent or received kudos, with their kudos_count
	// We query senders and receivers separately, then merge in JS
	const { data: senders, error: sendersError } = await adminClient
		.from('kudos')
		.select('sender_id')
		.is('deleted_at', null);

	if (sendersError) {
		console.error('[spotlight] Senders query failed:', sendersError.message);
		return NextResponse.json({ error: 'Failed to fetch senders' }, { status: 500 });
	}

	const { data: receivers, error: receiversError } = await adminClient
		.from('kudos')
		.select('receiver_id')
		.is('deleted_at', null);

	if (receiversError) {
		console.error('[spotlight] Receivers query failed:', receiversError.message);
		return NextResponse.json({ error: 'Failed to fetch receivers' }, { status: 500 });
	}

	// Count kudos per user (sent + received)
	const userCounts = new Map<number, number>();
	for (const row of senders) {
		const id = row.sender_id as number;
		userCounts.set(id, (userCounts.get(id) ?? 0) + 1);
	}
	for (const row of receivers) {
		const id = row.receiver_id as number;
		userCounts.set(id, (userCounts.get(id) ?? 0) + 1);
	}

	// Fetch user details for all involved users
	const userIds = Array.from(userCounts.keys());
	let nodes: Array<{ id: number; name: string; kudos_count: number }> = [];

	if (userIds.length > 0) {
		const { data: users, error: usersError } = await adminClient
			.from('users')
			.select('id, name')
			.in('id', userIds);

		if (usersError) {
			console.error('[spotlight] Users query failed:', usersError.message);
			return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
		}

		nodes = (users ?? []).map((u) => ({
			id: u.id as number,
			name: u.name as string,
			kudos_count: userCounts.get(u.id as number) ?? 0,
		}));
	}

	// Edges: distinct sender_id -> receiver_id pairs
	const { data: edgeRows, error: edgesError } = await adminClient
		.from('kudos')
		.select('sender_id, receiver_id')
		.is('deleted_at', null);

	if (edgesError) {
		console.error('[spotlight] Edges query failed:', edgesError.message);
		return NextResponse.json({ error: 'Failed to fetch edges' }, { status: 500 });
	}

	const edgeSet = new Set<string>();
	const edges: Array<{ sender_id: number; receiver_id: number }> = [];
	for (const row of edgeRows ?? []) {
		const key = `${row.sender_id}-${row.receiver_id}`;
		if (!edgeSet.has(key)) {
			edgeSet.add(key);
			edges.push({
				sender_id: row.sender_id as number,
				receiver_id: row.receiver_id as number,
			});
		}
	}

	return NextResponse.json({
		total_kudos: totalKudos ?? 0,
		nodes,
		edges,
	});
}
