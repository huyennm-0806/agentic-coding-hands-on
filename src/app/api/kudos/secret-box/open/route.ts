import { NextResponse } from 'next/server';

import { createClient, createServiceClient } from '@/libs/supabase/server';

/** POST /api/kudos/secret-box/open — open the next unopened secret box. */
export async function POST(): Promise<NextResponse> {
	// Auth check
	const supabase = await createClient();
	const { data: { user }, error: authError } = await supabase.auth.getUser();
	if (authError || !user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	const adminClient = createServiceClient();

	// Look up internal user ID
	const { data: userRow, error: userError } = await adminClient
		.from('users')
		.select('id')
		.eq('email', user.email!)
		.single();

	if (userError || !userRow) {
		return NextResponse.json({ error: 'User not found' }, { status: 404 });
	}

	const userId = userRow.id as number;

	// Find first unopened secret box
	const { data: secretBox, error: boxError } = await adminClient
		.from('secret_boxes')
		.select('id')
		.eq('user_id', userId)
		.eq('is_opened', false)
		.order('id', { ascending: true })
		.limit(1)
		.maybeSingle();

	if (boxError) {
		console.error('[secret-box] Query failed:', boxError.message);
		return NextResponse.json({ error: 'Failed to query secret boxes' }, { status: 500 });
	}

	if (!secretBox) {
		return NextResponse.json({ error: 'No unopened secret boxes' }, { status: 404 });
	}

	// Fetch all badges for weighted random selection
	const { data: badges, error: badgesError } = await adminClient
		.from('badges')
		.select('id, name, slug, icon_url, description, probability');

	if (badgesError || !badges || badges.length === 0) {
		console.error('[secret-box] Badges query failed:', badgesError?.message);
		return NextResponse.json({ error: 'Failed to fetch badges' }, { status: 500 });
	}

	// Weighted random selection based on probability
	const totalWeight = badges.reduce((sum, b) => sum + ((b.probability as number) ?? 1), 0);
	let random = Math.random() * totalWeight;
	let selectedBadge = badges[0];
	for (const badge of badges) {
		random -= (badge.probability as number) ?? 1;
		if (random <= 0) {
			selectedBadge = badge;
			break;
		}
	}

	// Update secret box
	const { error: updateError } = await adminClient
		.from('secret_boxes')
		.update({
			is_opened: true,
			opened_at: new Date().toISOString(),
			badge_id: selectedBadge.id,
		})
		.eq('id', secretBox.id);

	if (updateError) {
		console.error('[secret-box] Update failed:', updateError.message);
		return NextResponse.json({ error: 'Failed to open secret box' }, { status: 500 });
	}

	// Insert into user_badges
	const { error: badgeInsertError } = await adminClient
		.from('user_badges')
		.insert({ user_id: userId, badge_id: selectedBadge.id });

	if (badgeInsertError) {
		console.error('[secret-box] Badge insert failed:', badgeInsertError.message);
	}

	// Check if this badge is new for the user (existed before this insert)
	const { count: existingCount } = await adminClient
		.from('user_badges')
		.select('*', { count: 'exact', head: true })
		.eq('user_id', userId)
		.eq('badge_id', selectedBadge.id);

	const isNew = (existingCount ?? 0) <= 1;

	// Count collected unique badge types
	const { data: collectedRows, error: collectedError } = await adminClient
		.from('user_badges')
		.select('badge_id')
		.eq('user_id', userId);

	let collectedCount = 0;
	if (!collectedError && collectedRows) {
		const uniqueBadgeIds = new Set(collectedRows.map((r) => r.badge_id));
		collectedCount = uniqueBadgeIds.size;
	}

	return NextResponse.json({
		icon_name: selectedBadge.name as string,
		icon_url: selectedBadge.icon_url as string,
		is_new: isNew,
		collected_count: collectedCount,
		total_types: 6,
	});
}
