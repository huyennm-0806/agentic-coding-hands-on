import { getCloudflareContext } from '@opennextjs/cloudflare';
import { NextResponse } from 'next/server';

import { fetchEventConfig, parseTargetDatetime } from '@/features/homepage/services/event-service';
import type { EventConfig } from '@/features/homepage/types';

export async function GET(): Promise<NextResponse<EventConfig>> {
	const { env } = await getCloudflareContext({ async: true });
	const raw: string | undefined = env.SAA_EVENT_TARGET_DATETIME;
	const targetDatetime = parseTargetDatetime(raw);
	const config = fetchEventConfig(targetDatetime);
	return NextResponse.json(config);
}
