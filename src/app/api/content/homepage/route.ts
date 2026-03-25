import { NextRequest, NextResponse } from 'next/server';

import { fetchHomepageContent } from '@/features/homepage/services/homepage-content-service';
import type { RootFurtherContent } from '@/features/homepage/types';

export async function GET(request: NextRequest): Promise<NextResponse<RootFurtherContent>> {
	const { searchParams } = new URL(request.url);
	const lang = searchParams.get('lang') === 'en' ? 'en' : 'vi';
	const content = fetchHomepageContent(lang);
	return NextResponse.json(content);
}
