import { NextResponse } from 'next/server';

import { createClient, createServiceClient } from '@/libs/supabase/server';
import { highlightQuerySchema } from '@/features/kudos/schemas/live-board-schema';

/** GET /api/kudos/highlight — paginated kudos sorted by heart_count DESC with optional filters. */
export async function GET(request: Request): Promise<NextResponse> {
	const { searchParams } = new URL(request.url);
	const parsed = highlightQuerySchema.safeParse({
		page: searchParams.get('page') ?? undefined,
		limit: searchParams.get('limit') ?? undefined,
		hashtag_id: searchParams.get('hashtag_id') ?? undefined,
		department_id: searchParams.get('department_id') ?? undefined,
	});
	if (!parsed.success) {
		return NextResponse.json(
			{ error: parsed.error.flatten().fieldErrors },
			{ status: 400 },
		);
	}

	const { page, limit, hashtag_id, department_id } = parsed.data;
	const offset = (page - 1) * limit;

	// Identify the current user (optional — used for heart check)
	const supabase = await createClient();
	const { data: { user } } = await supabase.auth.getUser();

	let currentUserId: number | null = null;
	const adminClient = createServiceClient();

	if (user?.email) {
		const { data: userRow } = await adminClient
			.from('users')
			.select('id')
			.eq('email', user.email)
			.single();
		currentUserId = userRow?.id ?? null;
	}

	// If hashtag_id is provided, first get kudo IDs that have that hashtag
	let hashtagKudoIds: number[] | null = null;
	if (hashtag_id) {
		const { data: hashtagRows } = await adminClient
			.from('kudo_hashtags')
			.select('kudo_id')
			.eq('hashtag_id', hashtag_id);
		hashtagKudoIds = (hashtagRows ?? []).map((r) => r.kudo_id);
		if (hashtagKudoIds.length === 0) {
			return NextResponse.json({
				data: [],
				page,
				total_pages: 0,
				total_count: 0,
			});
		}
	}

	// Build count query
	let countQuery = adminClient
		.from('kudos')
		.select('*', { count: 'exact', head: true })
		.is('deleted_at', null);

	if (hashtagKudoIds) {
		countQuery = countQuery.in('id', hashtagKudoIds);
	}
	if (department_id) {
		countQuery = countQuery.eq('receiver_id', department_id);
	}

	// For department_id filter, we need to filter by receiver's department.
	// Since we can't easily filter by a joined column, we'll get receiver IDs first.
	let departmentReceiverIds: number[] | null = null;
	if (department_id) {
		const { data: deptUsers } = await adminClient
			.from('users')
			.select('id')
			.eq('department_id', department_id);
		departmentReceiverIds = (deptUsers ?? []).map((u) => u.id);
		if (departmentReceiverIds.length === 0) {
			return NextResponse.json({
				data: [],
				page,
				total_pages: 0,
				total_count: 0,
			});
		}
	}

	// Rebuild count query with proper filters
	let countQuery2 = adminClient
		.from('kudos')
		.select('*', { count: 'exact', head: true })
		.is('deleted_at', null);

	if (hashtagKudoIds) {
		countQuery2 = countQuery2.in('id', hashtagKudoIds);
	}
	if (departmentReceiverIds) {
		countQuery2 = countQuery2.in('receiver_id', departmentReceiverIds);
	}

	const { count: totalCount, error: countError } = await countQuery2;

	if (countError) {
		return NextResponse.json({ error: 'Failed to count kudos' }, { status: 500 });
	}

	const total = totalCount ?? 0;
	const totalPages = Math.ceil(total / limit);

	// Fetch kudos page sorted by heart_count DESC
	let kudosQuery = adminClient
		.from('kudos')
		.select(`
			id, title, content, is_anonymous, heart_count, created_at,
			sender:users!kudos_sender_id_fkey(id, name, email, avatar_url, department:departments(id, name, slug)),
			receiver:users!kudos_receiver_id_fkey(id, name, email, avatar_url, department:departments(id, name, slug))
		`)
		.is('deleted_at', null)
		.order('heart_count', { ascending: false })
		.range(offset, offset + limit - 1);

	if (hashtagKudoIds) {
		kudosQuery = kudosQuery.in('id', hashtagKudoIds);
	}
	if (departmentReceiverIds) {
		kudosQuery = kudosQuery.in('receiver_id', departmentReceiverIds);
	}

	const { data: kudos, error: kudosError } = await kudosQuery;

	if (kudosError) {
		console.error('[kudos-highlight] Query failed:', kudosError.message);
		return NextResponse.json({ error: 'Failed to fetch kudos' }, { status: 500 });
	}

	// For each kudo, fetch hashtags, images, and heart status
	const kudoIds = (kudos ?? []).map((k) => k.id);

	const [hashtagsResult, imagesResult, heartsResult] = await Promise.all([
		kudoIds.length > 0
			? adminClient
				.from('kudo_hashtags')
				.select('kudo_id, hashtag:hashtags(id, name, slug)')
				.in('kudo_id', kudoIds)
			: Promise.resolve({ data: [], error: null }),
		kudoIds.length > 0
			? adminClient
				.from('kudo_images')
				.select('kudo_id, image_url, sort_order')
				.in('kudo_id', kudoIds)
				.order('sort_order', { ascending: true })
			: Promise.resolve({ data: [], error: null }),
		kudoIds.length > 0 && currentUserId
			? adminClient
				.from('kudo_hearts')
				.select('kudo_id')
				.in('kudo_id', kudoIds)
				.eq('user_id', currentUserId)
			: Promise.resolve({ data: [], error: null }),
	]);

	const hashtagsByKudo = new Map<number, typeof hashtagsResult.data>();
	for (const row of hashtagsResult.data ?? []) {
		const arr = hashtagsByKudo.get(row.kudo_id) ?? [];
		arr.push(row);
		hashtagsByKudo.set(row.kudo_id, arr);
	}

	const imagesByKudo = new Map<number, typeof imagesResult.data>();
	for (const row of imagesResult.data ?? []) {
		const arr = imagesByKudo.get(row.kudo_id) ?? [];
		arr.push(row);
		imagesByKudo.set(row.kudo_id, arr);
	}

	const heartedKudoIds = new Set(
		(heartsResult.data ?? []).map((r) => r.kudo_id),
	);

	const data = (kudos ?? []).map((kudo) => {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const sender = kudo.sender as any;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const receiver = kudo.receiver as any;
		return {
			id: kudo.id,
			award_title: kudo.title,
			message: kudo.content,
			posted_at: kudo.created_at,
			is_anonymous: kudo.is_anonymous,
			heart_count: kudo.heart_count,
			is_hearted_by_me: heartedKudoIds.has(kudo.id),
			post_url: `/kudos/${kudo.id}`,
			sender: {
				id: sender?.id ?? 0,
				name: sender?.name ?? '',
				avatar_url: sender?.avatar_url ?? null,
				department_name: sender?.department?.name ?? '',
				hero_level: null,
			},
			receiver: {
				id: receiver?.id ?? 0,
				name: receiver?.name ?? '',
				avatar_url: receiver?.avatar_url ?? null,
				department_name: receiver?.department?.name ?? '',
				hero_level: null,
			},
			hashtags: (hashtagsByKudo.get(kudo.id) ?? []).map((h) => h.hashtag).filter(Boolean),
			images: (imagesByKudo.get(kudo.id) ?? []).map((i) => i.image_url),
		};
	});

	return NextResponse.json({
		data,
		page,
		total_pages: totalPages,
		total_count: total,
	});
}
