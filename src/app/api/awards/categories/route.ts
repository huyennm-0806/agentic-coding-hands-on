import { NextResponse } from 'next/server';

import { fetchAwardCategories } from '@/features/homepage/services/award-service';
import type { AwardCategory } from '@/features/homepage/types';

export async function GET(): Promise<NextResponse<AwardCategory[]>> {
	const awards = fetchAwardCategories();
	return NextResponse.json(awards);
}
