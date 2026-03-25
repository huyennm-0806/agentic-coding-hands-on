import { getCloudflareContext } from '@opennextjs/cloudflare';
import type { Metadata } from 'next';
import React from 'react';

import HomepageClientShell from '@/app/HomepageClientShell';
import HomepageFooter from '@/components/layout/HomepageFooter';
import AwardsSection from '@/features/homepage/components/AwardsSection';
import HeroBackground from '@/features/homepage/components/HeroBackground';
import HeroSection from '@/features/homepage/components/HeroSection';
import KudosSection from '@/features/homepage/components/KudosSection';
import RootFurtherContent from '@/features/homepage/components/RootFurtherContent';
import { fetchAwardCategories } from '@/features/homepage/services/award-service';
import { parseTargetDatetime } from '@/features/homepage/services/event-service';
import { fetchKudosPromo } from '@/features/homepage/services/kudos-service';
import { createClient } from '@/libs/supabase/server';

export const metadata: Metadata = {
	title: 'Sun* Annual Awards 2025 | ROOT FURTHER',
	description: 'SAA 2025 — ROOT FURTHER. Khám phá hệ thống giải thưởng Sun* Annual Awards 2025.',
	openGraph: {
		title: 'Sun* Annual Awards 2025 | ROOT FURTHER',
		description: 'SAA 2025 — ROOT FURTHER. Khám phá hệ thống giải thưởng Sun* Annual Awards 2025.',
		images: [{ url: '/assets/homepage/images/hero-bg.jpg' }],
	},
};

type SupabaseUser = {
	id: string;
	email?: string;
	role?: string;
	avatarUrl?: string;
};

/**
 * Homepage — Server Component page.
 * Fetches all data in parallel and renders full page layout.
 */
export default async function HomePage(): Promise<React.ReactElement> {
	// Resolve all data in parallel
	const [targetDatetime, kudosPromo, sessionResult] = await Promise.all([
		(async (): Promise<string> => {
			try {
				const { env } = await getCloudflareContext({ async: true });
				const raw: string | undefined = env.SAA_EVENT_TARGET_DATETIME;
				// Fallback: if undefined, pass empty string per T067
				return parseTargetDatetime(raw ?? '');
			} catch {
				return '';
			}
		})(),
		Promise.resolve(fetchKudosPromo()),
		(async (): Promise<{ user: SupabaseUser | null; unreadCount: number }> => {
			try {
				const supabase = await createClient();
				const { data } = await supabase.auth.getUser();
				if (!data.user) return { user: null, unreadCount: 0 };
				const user: SupabaseUser = {
					id: data.user.id,
					email: data.user.email ?? undefined,
					role: (data.user.user_metadata?.role as string | undefined) ?? undefined,
					avatarUrl:
						(data.user.user_metadata?.avatar_url as string | undefined) ?? undefined,
				};
				// TODO: Replace with real unread count query once notifications table is ready
				return { user, unreadCount: 0 };
			} catch {
				return { user: null, unreadCount: 0 };
			}
		})(),
	]);

	const { user, unreadCount } = sessionResult;

	return (
		<>
			{/* Sticky Header + Floating Widget — Client Components with ssr:false */}
			<HomepageClientShell user={user} unreadNotificationCount={unreadCount} />

			<main
				style={{
					background: '#00101A',
					minHeight: '100vh',
					color: '#FFFFFF',
					position: 'relative',
				}}
			>
				{/* Page-level hero background (1512×1392px, absolute) — matches Keyvisual Background GROUP in design */}
				<div
					aria-hidden="true"
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						width: '100%',
						height: 1392,
						overflow: 'hidden',
						zIndex: 0,
					}}
				>
					<HeroBackground />
				</div>

				{/* Bìa FRAME — all sections in natural flow, matches design: flex-col gap:120 py:96 px:144 */}
				<div
					style={{
						position: 'relative',
						zIndex: 1,
						padding: '96px 144px',
						display: 'flex',
						flexDirection: 'column',
						gap: 120,
					}}
				>
					{/* Hero Section — content only (logo, countdown, event info, CTA) */}
					<HeroSection targetDatetime={targetDatetime} />

					{/* ROOT FURTHER content block */}
					<RootFurtherContent />

					{/* Awards Section */}
					<AwardsSection awards={fetchAwardCategories()} />
				</div>

				{/* Sun* Kudos Section — outside Bìa FRAME per design */}
				<div style={{ padding: '0 144px 96px' }}>
					<KudosSection kudosPromo={kudosPromo} />
				</div>
			</main>

			{/* Footer */}
			<HomepageFooter />
		</>
	);
}
