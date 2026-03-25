import { NextResponse } from 'next/server';

import { fetchKudosPromo } from '@/features/homepage/services/kudos-service';
import type { KudosPromo } from '@/features/homepage/types';

export async function GET(): Promise<NextResponse<KudosPromo>> {
	const kudosPromo = fetchKudosPromo();
	return NextResponse.json(kudosPromo);
}
