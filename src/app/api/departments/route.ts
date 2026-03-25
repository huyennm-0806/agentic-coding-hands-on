import { NextResponse } from 'next/server';

import { createServiceClient } from '@/libs/supabase/server';

/** GET /api/departments — list all departments. */
export async function GET(): Promise<NextResponse> {
	const adminClient = createServiceClient();

	const { data, error } = await adminClient
		.from('departments')
		.select('id, name, slug')
		.order('name', { ascending: true });

	if (error) {
		console.error('[departments] Query failed:', error.message);
		return NextResponse.json({ error: 'Failed to fetch departments' }, { status: 500 });
	}

	return NextResponse.json({ data: data ?? [] });
}
