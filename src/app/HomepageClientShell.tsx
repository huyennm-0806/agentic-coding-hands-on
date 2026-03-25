'use client';

/**
 * HomepageClientShell — Client Component wrapper for browser-only components.
 *
 * `ssr: false` is only valid inside Client Components (Next.js 15 constraint).
 * AppHeader and FloatingWidget both use browser APIs (localStorage, fixed positioning)
 * so they must be lazy-loaded client-side only.
 */

import dynamic from 'next/dynamic';
import React, { useState } from 'react';

const AppHeader = dynamic(() => import('@/components/layout/AppHeader'), { ssr: false });
const FloatingWidget = dynamic(
	() => import('@/features/homepage/components/FloatingWidget'),
	{ ssr: false },
);
const TheLePanel = dynamic(
	() => import('@/features/homepage/components/TheLePanel'),
	{ ssr: false },
);
const WriteKudoModal = dynamic(
	() => import('@/features/kudos/components/WriteKudoModal'),
	{ ssr: false },
);
const WriteKudoForm = dynamic(
	() => import('@/features/kudos/components/WriteKudoForm'),
	{ ssr: false },
);

type User = {
	id: string;
	email?: string;
	role?: string;
	avatarUrl?: string;
};

type HomepageClientShellProps = {
	user: User | null;
	unreadNotificationCount: number;
};

export default function HomepageClientShell({
	user,
	unreadNotificationCount,
}: HomepageClientShellProps): React.ReactElement {
	const [isTheLePanelOpen, setIsTheLePanelOpen] = useState(false);
	const [isWriteKudoOpen, setIsWriteKudoOpen] = useState(false);

	const openWriteKudo = (): void => setIsWriteKudoOpen(true);
	const closeWriteKudo = (): void => setIsWriteKudoOpen(false);

	return (
		<>
			<AppHeader user={user} unreadNotificationCount={unreadNotificationCount} />
			<FloatingWidget
				onOpenTheLePanel={() => setIsTheLePanelOpen(true)}
				onOpenWriteKudo={openWriteKudo}
			/>
			<TheLePanel
				isOpen={isTheLePanelOpen}
				onClose={() => setIsTheLePanelOpen(false)}
				onOpenWriteKudo={openWriteKudo}
			/>
			{isWriteKudoOpen && (
				<WriteKudoModal onClose={closeWriteKudo}>
					<WriteKudoForm onClose={closeWriteKudo} />
				</WriteKudoModal>
			)}
		</>
	);
}
