import type { Metadata } from 'next';
import React from 'react';

import HomepageClientShell from '@/app/HomepageClientShell';
import HomepageFooter from '@/components/layout/HomepageFooter';
import AwardsLayout from '@/features/awards-information/components/AwardsLayout';
import AwardsSectionTitle from '@/features/awards-information/components/AwardsSectionTitle';
import KeyvisualBanner from '@/features/awards-information/components/KeyvisualBanner';
import KudosSection from '@/features/homepage/components/KudosSection';
import { fetchAwardCategories } from '@/features/homepage/services/award-service';
import { fetchKudosPromo } from '@/features/homepage/services/kudos-service';
import { createClient } from '@/libs/supabase/server';

export const metadata: Metadata = {
	title: 'Hệ thống giải thưởng | SAA 2025',
	description:
		'Khám phá hệ thống giải thưởng Sun* Annual Awards 2025 — Top Talent, Top Project, MVP và nhiều giải thưởng danh giá khác.',
	openGraph: {
		title: 'Hệ thống giải thưởng | SAA 2025',
		description:
			'Khám phá hệ thống giải thưởng Sun* Annual Awards 2025 — Top Talent, Top Project, MVP và nhiều giải thưởng danh giá khác.',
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
 * Awards Information page — Server Component.
 * Fetches awards, kudos promo, and auth data in parallel.
 */
export default async function AwardsInformationPage(): Promise<React.ReactElement> {
	const [awards, kudosPromo, sessionResult] = await Promise.all([
		Promise.resolve(fetchAwardCategories()),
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
				return { user, unreadCount: 0 };
			} catch {
				return { user: null, unreadCount: 0 };
			}
		})(),
	]);

	const { user, unreadCount } = sessionResult;


	return (
		<>
			<HomepageClientShell user={user} unreadNotificationCount={unreadCount} />

			<main
				style={{
					background: '#00101A',
					minHeight: '100vh',
					color: '#FFFFFF',
				}}
			>
				{/* Keyvisual — full width banner with background image behind title */}
				<KeyvisualBanner>
					<AwardsSectionTitle />
				</KeyvisualBanner>

				{/* Awards layout — below the banner */}
				<div className="flex flex-col px-4 py-24 sm:px-6 md:px-12 lg:px-36">
					<AwardsLayout awards={awards} />
				</div>

				{/* Sun* Kudos Section */}
				<div className="px-4 pb-24 sm:px-6 md:px-12 lg:px-36">
					<KudosSection kudosPromo={kudosPromo} />
				</div>
			</main>

			<HomepageFooter />
		</>
	);
}
