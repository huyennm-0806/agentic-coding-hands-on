import { NextResponse } from 'next/server';

import { createClient, createServiceClient } from '@/libs/supabase/server';

/** GET /api/kudos/stats — returns the current user's kudos statistics. */
export async function GET(): Promise<NextResponse> {
	// Auth check — identify the current user
	const supabase = await createClient();
	const { data: { user }, error: authError } = await supabase.auth.getUser();
	if (authError || !user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	const adminClient = createServiceClient();

	// Look up the user's internal ID
	const { data: userRow, error: userError } = await adminClient
		.from('users')
		.select('id')
		.eq('email', user.email!)
		.single();

	if (userError || !userRow) {
		return NextResponse.json({ error: 'User not found' }, { status: 404 });
	}

	const userId = userRow.id as number;

	// Run all stat queries in parallel
	const [
		receivedResult,
		sentResult,
		heartsResult,
		eventConfigResult,
		boxesOpenedResult,
		boxesUnopenedResult,
		collectedIconsResult,
	] = await Promise.all([
		// kudos_received
		adminClient
			.from('kudos')
			.select('*', { count: 'exact', head: true })
			.eq('receiver_id', userId)
			.is('deleted_at', null),
		// kudos_sent
		adminClient
			.from('kudos')
			.select('*', { count: 'exact', head: true })
			.eq('sender_id', userId)
			.is('deleted_at', null),
		// hearts_received: SUM of heart_count on kudos where receiver
		adminClient
			.from('kudos')
			.select('heart_count')
			.eq('receiver_id', userId)
			.is('deleted_at', null),
		// event_config for multiplier check
		adminClient
			.from('event_config')
			.select('deadline')
			.limit(1)
			.single(),
		// secret_boxes_opened
		adminClient
			.from('secret_boxes')
			.select('*', { count: 'exact', head: true })
			.eq('user_id', userId)
			.eq('is_opened', true),
		// secret_boxes_unopened
		adminClient
			.from('secret_boxes')
			.select('*', { count: 'exact', head: true })
			.eq('user_id', userId)
			.eq('is_opened', false),
		// collected_icons
		adminClient
			.from('user_badges')
			.select('badge:badges(name)')
			.eq('user_id', userId),
	]);

	const kudosReceived = receivedResult.count ?? 0;
	const kudosSent = sentResult.count ?? 0;

	// Sum heart_count manually
	const heartsReceived = (heartsResult.data ?? []).reduce(
		(sum, row) => sum + (row.heart_count ?? 0),
		0,
	);

	// Check multiplier: event deadline within 5 days
	let isMultiplierActive = false;
	let heartsMultiplier: number | null = null;
	if (eventConfigResult.data?.deadline) {
		const deadline = new Date(eventConfigResult.data.deadline);
		const now = new Date();
		const diffMs = deadline.getTime() - now.getTime();
		const diffDays = diffMs / (1000 * 60 * 60 * 24);
		if (diffDays >= 0 && diffDays <= 5) {
			isMultiplierActive = true;
			heartsMultiplier = 2;
		}
	}

	const secretBoxesOpened = boxesOpenedResult.count ?? 0;
	const secretBoxesUnopened = boxesUnopenedResult.count ?? 0;

	// Distinct badge names
	const collectedIcons = [
		...new Set(
			(collectedIconsResult.data ?? [])
				.map((row) => (row.badge as unknown as { name: string })?.name)
				.filter(Boolean),
		),
	];

	return NextResponse.json({
		kudos_received: kudosReceived,
		kudos_sent: kudosSent,
		hearts_received: heartsReceived,
		is_multiplier_active: isMultiplierActive,
		hearts_multiplier: heartsMultiplier,
		secret_boxes_opened: secretBoxesOpened,
		secret_boxes_unopened: secretBoxesUnopened,
		collected_icons: collectedIcons,
		total_icon_types: 6,
	});
}
