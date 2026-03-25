import { getCloudflareContext } from '@opennextjs/cloudflare';
import type { Metadata } from 'next';
import React from 'react';

import PrelaunchBackground from '@/features/homepage/components/PrelaunchBackground';
import PrelaunchCountdown from '@/features/homepage/components/PrelaunchCountdown';
import { parseTargetDatetime } from '@/features/homepage/services/event-service';

export const metadata: Metadata = {
	title: 'Sắp diễn ra — Sun Annual Awards 2025',
	description: 'Sự kiện sẽ bắt đầu sau...',
};

export default async function CountdownPage(): Promise<React.ReactElement> {
	let targetDatetime = '';
	try {
		const { env } = await getCloudflareContext({ async: true });
		const raw: string | undefined = env.SAA_EVENT_TARGET_DATETIME;
		targetDatetime = parseTargetDatetime(raw ?? '');
	} catch {
		targetDatetime = '';
	}

	return (
		<div className="relative min-h-screen overflow-hidden bg-[#00101A]">
			<PrelaunchBackground />
			<div className="relative z-10 flex min-h-screen items-center justify-center">
				<PrelaunchCountdown targetDatetime={targetDatetime} />
			</div>
		</div>
	);
}
