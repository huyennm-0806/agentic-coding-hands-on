import { NextResponse } from 'next/server';

import { createClient, createServiceClient } from '@/libs/supabase/server';
import { userSearchQuerySchema } from '@/features/kudos/schemas/kudo-schema';

type UserSearchItem = {
	id: number;
	name: string;
	email: string;
	avatar_url: string | null;
	department_id: number | null;
};

/** GET /api/users/search?q=... — autocomplete user search for Kudo recipient. */
export async function GET(request: Request): Promise<NextResponse> {
	const { searchParams } = new URL(request.url);
	const parsed = userSearchQuerySchema.safeParse({ q: searchParams.get('q') ?? '' });

	if (!parsed.success) {
		return NextResponse.json(
			{ error: parsed.error.flatten().fieldErrors },
			{ status: 400 },
		);
	}

	// Auth check — identify the current user
	const supabase = await createClient();
	const { data: { user } } = await supabase.auth.getUser();

	const query = parsed.data.q;

	// Use service client to query users (bypasses RLS / session issues)
	const adminClient = createServiceClient();
	let dbQuery = adminClient
		.from('users')
		.select('id, name, email, avatar_url, department_id')
		.or(`name.ilike.%${query}%,email.ilike.%${query}%`)
		.limit(10);

	// Exclude the current user from results if authenticated
	if (user?.email) {
		dbQuery = dbQuery.neq('email', user.email);
	}

	const { data, error } = await dbQuery;

	if (error) {
		console.error('[user-search] Query error:', error.message, error.details);
		return NextResponse.json({ error: 'Search failed' }, { status: 500 });
	}

	return NextResponse.json(data as UserSearchItem[]);
}
