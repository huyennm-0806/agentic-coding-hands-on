import { NextResponse } from 'next/server';

import { createClient, createServiceClient } from '@/libs/supabase/server';
import { createKudoSchema } from '@/features/kudos/schemas/kudo-schema';
import { kudosFeedQuerySchema } from '@/features/kudos/schemas/live-board-schema';

/** POST /api/kudos — create a new Kudo with hashtags and optional images. */
export async function POST(request: Request): Promise<NextResponse> {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
	}

	const parsed = createKudoSchema.safeParse(body);
	if (!parsed.success) {
		return NextResponse.json(
			{ error: parsed.error.flatten().fieldErrors },
			{ status: 400 },
		);
	}

	// Auth check — identify the current user
	const supabase = await createClient();
	const { data: { user }, error: authError } = await supabase.auth.getUser();
	if (authError || !user) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
	}

	// Use service client for all DB operations (bypasses session/RLS issues)
	const adminClient = createServiceClient();

	// Look up the sender's internal user ID by email (auth user email → public.users email)
	const { data: senderRow, error: senderError } = await adminClient
		.from('users')
		.select('id')
		.eq('email', user.email!)
		.single();

	if (senderError || !senderRow) {
		return NextResponse.json({ error: 'User not found' }, { status: 404 });
	}

	const senderId = senderRow.id as number;
	const { receiver_id, title, content, hashtag_ids, image_urls, is_anonymous } = parsed.data;

	// Self-send prevention
	if (senderId === receiver_id) {
		return NextResponse.json(
			{ error: 'Cannot send a Kudo to yourself' },
			{ status: 422 },
		);
	}

	// Sanitize HTML content server-side
	let sanitizedContent = content;
	try {
		const DOMPurify = (await import('isomorphic-dompurify')).default;
		sanitizedContent = DOMPurify.sanitize(content, {
			ALLOWED_TAGS: ['p', 'strong', 'em', 's', 'u', 'a', 'ol', 'li', 'blockquote', 'br'],
			ALLOWED_ATTR: ['href'],
		});
	} catch {
		// If DOMPurify fails to load, strip all HTML tags as fallback
		sanitizedContent = content.replace(/<[^>]*>/g, '');
	}

	// Insert kudo
	const { data: kudo, error: kudoError } = await adminClient
		.from('kudos')
		.insert({
			sender_id: senderId,
			receiver_id,
			title,
			content: sanitizedContent,
			is_anonymous,
		})
		.select('id')
		.single();

	if (kudoError || !kudo) {
		console.error('[create-kudo] Insert failed:', kudoError?.message);
		return NextResponse.json({ error: 'Failed to create Kudo' }, { status: 500 });
	}

	const kudoId = kudo.id as number;

	// Insert kudo_hashtags
	if (hashtag_ids.length > 0) {
		const hashtagRows = hashtag_ids.map((hashtag_id) => ({
			kudo_id: kudoId,
			hashtag_id,
		}));
		const { error: hashtagError } = await adminClient
			.from('kudo_hashtags')
			.insert(hashtagRows);

		if (hashtagError) {
			console.error('[create-kudo] Hashtag insert failed:', hashtagError.message);
		}
	}

	// Insert kudo_images
	if (image_urls.length > 0) {
		const imageRows = image_urls.map((image_url, i) => ({
			kudo_id: kudoId,
			image_url,
			sort_order: i,
		}));
		const { error: imageError } = await adminClient
			.from('kudo_images')
			.insert(imageRows);

		if (imageError) {
			console.error('[create-kudo] Image insert failed:', imageError.message);
		}
	}

	return NextResponse.json({ id: kudoId }, { status: 201 });
}

/** GET /api/kudos — paginated kudos feed sorted by newest first. */
export async function GET(request: Request): Promise<NextResponse> {
	const { searchParams } = new URL(request.url);
	const parsed = kudosFeedQuerySchema.safeParse({
		page: searchParams.get('page') ?? undefined,
		limit: searchParams.get('limit') ?? undefined,
	});
	if (!parsed.success) {
		return NextResponse.json(
			{ error: parsed.error.flatten().fieldErrors },
			{ status: 400 },
		);
	}

	const { page, limit } = parsed.data;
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

	// 1. Count total kudos
	const { count: totalCount, error: countError } = await adminClient
		.from('kudos')
		.select('*', { count: 'exact', head: true })
		.is('deleted_at', null);

	if (countError) {
		return NextResponse.json({ error: 'Failed to count kudos' }, { status: 500 });
	}

	const total = totalCount ?? 0;
	const totalPages = Math.ceil(total / limit);

	// 2. Fetch kudos page with sender/receiver info
	const { data: kudos, error: kudosError } = await adminClient
		.from('kudos')
		.select(`
			id, title, content, is_anonymous, heart_count, created_at,
			sender:users!kudos_sender_id_fkey(id, name, email, avatar_url, department:departments(id, name, slug)),
			receiver:users!kudos_receiver_id_fkey(id, name, email, avatar_url, department:departments(id, name, slug))
		`)
		.is('deleted_at', null)
		.order('created_at', { ascending: false })
		.range(offset, offset + limit - 1);

	if (kudosError) {
		console.error('[kudos-feed] Query failed:', kudosError.message);
		return NextResponse.json({ error: 'Failed to fetch kudos' }, { status: 500 });
	}

	// 3. For each kudo, fetch hashtags and images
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
		// 4. Check if current user hearted each kudo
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
