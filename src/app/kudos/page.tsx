import type { Metadata } from 'next';
import React from 'react';

import HomepageClientShell from '@/app/HomepageClientShell';
import HomepageFooter from '@/components/layout/HomepageFooter';
import KudosLiveBoard from '@/app/kudos/KudosLiveBoard';
import { createClient } from '@/libs/supabase/server';

export const metadata: Metadata = {
	title: 'Sun* Kudos - Live Board | SAA 2025',
	description: 'Hệ thống ghi nhận và cảm ơn Sun* Kudos. Xem Highlight Kudos, Spotlight Board, và tất cả lời cảm ơn.',
	openGraph: {
		title: 'Sun* Kudos - Live Board | SAA 2025',
		description: 'Hệ thống ghi nhận và cảm ơn Sun* Kudos.',
		images: [{ url: '/assets/homepage/images/hero-bg.jpg' }],
	},
};

type SupabaseUser = {
	id: string;
	email?: string;
	role?: string;
	avatarUrl?: string;
};

export default async function KudosPage(): Promise<React.ReactElement> {
	const [sessionResult] = await Promise.all([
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
				<KudosLiveBoard />
			</main>

			<HomepageFooter />
		</>
	);
}
