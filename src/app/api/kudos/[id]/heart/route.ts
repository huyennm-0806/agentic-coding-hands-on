import { NextResponse } from 'next/server';

import { createClient, createServiceClient } from '@/libs/supabase/server';
import { heartParamsSchema } from '@/features/kudos/schemas/live-board-schema';

/** POST /api/kudos/[id]/heart — toggle heart on a kudo. */
export async function POST(
	request: Request,
	{ params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
	// Auth check
	const supabase = await createClient();
	const { data: { user }, error: authError } = await supabase.auth.getUser();
	if (authError || !user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	// Parse kudo id from URL params
	const { id: rawId } = await params;
	const parsed = heartParamsSchema.safeParse({ id: rawId });
	if (!parsed.success) {
		return NextResponse.json(
			{ error: parsed.error.flatten().fieldErrors },
			{ status: 400 },
		);
	}
	const kudoId = parsed.data.id;

	const adminClient = createServiceClient();

	// Look up the user's internal ID by email
	const { data: userRow, error: userError } = await adminClient
		.from('users')
		.select('id')
		.eq('email', user.email!)
		.single();

	if (userError || !userRow) {
		return NextResponse.json({ error: 'User not found' }, { status: 404 });
	}

	const userId = userRow.id as number;

	// Check if heart already exists
	const { data: existingHeart } = await adminClient
		.from('kudo_hearts')
		.select('kudo_id')
		.eq('kudo_id', kudoId)
		.eq('user_id', userId)
		.maybeSingle();

	if (existingHeart) {
		// Remove heart
		const { error: deleteError } = await adminClient
			.from('kudo_hearts')
			.delete()
			.eq('kudo_id', kudoId)
			.eq('user_id', userId);

		if (deleteError) {
			console.error('[heart] Delete failed:', deleteError.message);
			return NextResponse.json({ error: 'Failed to remove heart' }, { status: 500 });
		}

		// Fetch current count, then decrement
		const { data: currentKudo } = await adminClient
			.from('kudos')
			.select('heart_count')
			.eq('id', kudoId)
			.single();

		const newCount = Math.max(0, ((currentKudo?.heart_count as number) ?? 0) - 1);
		await adminClient
			.from('kudos')
			.update({ heart_count: newCount })
			.eq('id', kudoId);

		return NextResponse.json({ hearted: false, heart_count: newCount });
	}

	// Add heart — check if x2 multiplier is active
	let increment = 1;
	const { data: eventConfig } = await adminClient
		.from('event_config')
		.select('date')
		.eq('is_active', true)
		.single();

	if (eventConfig?.date) {
		const eventDate = new Date(eventConfig.date as string);
		const now = new Date();
		const diffMs = eventDate.getTime() - now.getTime();
		const diffDays = diffMs / (1000 * 60 * 60 * 24);
		if (diffDays >= 0 && diffDays <= 5) {
			increment = 2;
		}
	}

	// Insert heart
	const { error: insertError } = await adminClient
		.from('kudo_hearts')
		.insert({ kudo_id: kudoId, user_id: userId });

	if (insertError) {
		console.error('[heart] Insert failed:', insertError.message);
		return NextResponse.json({ error: 'Failed to add heart' }, { status: 500 });
	}

	// Increment heart_count
	const { data: currentKudo } = await adminClient
		.from('kudos')
		.select('heart_count')
		.eq('id', kudoId)
		.single();

	const newCount = ((currentKudo?.heart_count as number) ?? 0) + increment;
	await adminClient
		.from('kudos')
		.update({ heart_count: newCount })
		.eq('id', kudoId);

	return NextResponse.json({ hearted: true, heart_count: newCount });
}
