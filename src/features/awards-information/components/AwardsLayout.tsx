import React from 'react';

import type { AwardCategory } from '@/features/homepage/types';

import AwardDetailBlock from './AwardDetailBlock';
import AwardsNavMenu from './AwardsNavMenu';

type AwardsLayoutProps = {
	awards: AwardCategory[];
};

/**
 * Server Component — two-column layout for the awards page.
 * Left: sticky nav slot (filled by AwardsNavMenu in US2).
 * Right: vertical list of AwardDetailBlock components.
 */
export default function AwardsLayout({ awards }: AwardsLayoutProps): React.ReactElement {
	if (awards.length === 0) {
		return (
			<p
				style={{
					fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
					fontSize: 16,
					color: '#FFFFFF',
				}}
			>
				Không có giải thưởng nào.
			</p>
		);
	}

	return (
		<div className="flex flex-col gap-8 md:flex-row md:gap-20">
			{/* Left: sticky nav — hidden on mobile */}
			<div className="hidden md:block">
				<AwardsNavMenu awards={awards} />
			</div>

			{/* Right: award detail blocks */}
			<div className="flex flex-1 flex-col gap-20 md:max-w-[856px]">
				{awards.map((award, index) => (
					<AwardDetailBlock
						key={award.id}
						award={award}
						isLast={index === awards.length - 1}
					/>
				))}
			</div>
		</div>
	);
}
