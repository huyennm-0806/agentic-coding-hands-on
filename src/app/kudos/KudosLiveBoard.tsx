'use client';

import React, { useState } from 'react';

import { useI18n } from '@/libs/i18n';
import KVBanner from '@/features/kudos/components/KVBanner';
import HighlightSection from '@/features/kudos/components/HighlightSection';
import AllKudosSection from '@/features/kudos/components/AllKudosSection';
import KudosSidebar from '@/features/kudos/components/KudosSidebar';
import SectionHeader from '@/features/kudos/components/SectionHeader';
import SpotlightBoard from '@/features/kudos/components/SpotlightBoard';
import WriteKudoModal from '@/features/kudos/components/WriteKudoModal';
import WriteKudoForm from '@/features/kudos/components/WriteKudoForm';

function AllKudosSectionHeader(): React.ReactElement {
	const { t } = useI18n();
	return (
		<SectionHeader
			caption={t('kudosLive.sectionCaption')}
			title={t('kudosLive.allKudos.title')}
		/>
	);
}

/**
 * Client shell for the Kudos Live Board page.
 * Orchestrates all sections: Banner, Highlight, Spotlight, All Kudos, Sidebar.
 */
export default function KudosLiveBoard(): React.ReactElement {
	const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

	return (
		<div>
			{isWriteModalOpen && (
				<WriteKudoModal onClose={() => setIsWriteModalOpen(false)}>
					<WriteKudoForm onClose={() => setIsWriteModalOpen(false)} />
				</WriteKudoModal>
			)}

			{/* [A] KV Banner + CTA — full-width, outside container */}
			<section aria-label="Kudos Banner" style={{ marginBottom: 80 }}>
				<KVBanner onWriteKudo={() => setIsWriteModalOpen(true)} />
			</section>

			<div
				className="px-6 xl:px-13"
				style={{
					maxWidth: 1224,
					margin: '0 auto',
				}}
			>
			{/* [B] Highlight Kudos */}
			<div style={{ marginBottom: 80 }}>
				<HighlightSection />
			</div>

			{/* [B.6+B.7] Spotlight Board — Phase 6 */}
			<section aria-label="Spotlight Board" style={{ marginBottom: 80 }}>
				<SpotlightBoard />
			</section>

			{/* [C+D] All Kudos + Sidebar — Phase 4+5 */}
			<AllKudosSectionHeader />
			<div
				className="flex flex-col xl:flex-row"
				style={{
					gap: 24,
					alignItems: 'flex-start',
					marginTop: 24,
				}}
			>
				{/* [C] All Kudos feed (65%) — Phase 4 */}
				<div className="w-full xl:w-[65%]" style={{ flexShrink: 0 }}>
					<AllKudosSection />
				</div>

				{/* [D] Sidebar (35%) — Phase 5 */}
				<aside className="w-full xl:w-[35%] xl:sticky xl:top-20">
					<KudosSidebar />
				</aside>
			</div>
			</div>
		</div>
	);
}
