'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';

import type { AwardCategory } from '@/features/homepage/types';
import { useI18n } from '@/libs/i18n';

type AwardsNavMenuProps = {
	awards: AwardCategory[];
};

/**
 * Client Component — sticky left nav with scroll-spy for award sections.
 * IntersectionObserver highlights the currently visible section.
 * Supports smooth scroll (respects prefers-reduced-motion) and keyboard navigation.
 */
export default function AwardsNavMenu({ awards }: AwardsNavMenuProps): React.ReactElement {
	const { t } = useI18n();
	const [activeAwardSlug, setActiveAwardSlug] = useState('');

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const intersecting = entries.find((entry) => entry.isIntersecting);
				if (intersecting) {
					setActiveAwardSlug(intersecting.target.id);
				}
			},
			{ threshold: 0.4, rootMargin: '-80px 0px 0px 0px' },
		);

		for (const award of awards) {
			const el = document.getElementById(award.slug);
			if (el) observer.observe(el);
		}

		return () => observer.disconnect();
	}, [awards]);

	const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
		e.preventDefault();
		const el = document.getElementById(slug);
		if (!el) return;
		const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
			? 'instant'
			: 'smooth';
		el.scrollIntoView({ behavior: behavior as ScrollBehavior, block: 'start' });
	};

	return (
		<nav
			aria-label={t('awards.navAriaLabel')}
			style={{
				position: 'sticky',
				top: 96,
				alignSelf: 'flex-start',
				width: 178,
				display: 'flex',
				flexDirection: 'column',
				gap: 16,
			}}
		>
			{awards.map((award) => {
				const isActive = activeAwardSlug === award.slug;
				return (
					<a
						key={award.slug}
						href={`#${award.slug}`}
						onClick={(e) => handleClick(e, award.slug)}
						style={{
							display: 'flex',
							flexDirection: 'row',
							alignItems: 'center',
							gap: 4,
							padding: 16,
							fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
							fontSize: 14,
							fontWeight: 700,
							lineHeight: '20px',
							letterSpacing: '0.25px',
							color: isActive ? '#FFEA9E' : '#FFFFFF',
							textDecoration: 'none',
							borderRadius: isActive ? 0 : 4,
							borderBottom: isActive ? '1px solid #FFEA9E' : '1px solid transparent',
							background: 'transparent',
							transition: 'background 0.15s ease-in-out, color 0.15s ease-in-out',
						}}
						className="hover:bg-[rgba(255,234,158,0.1)] hover:text-[#FFEA9E] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
					>
						<Image
							src="/assets/homepage/icons/target.svg"
							alt=""
							width={24}
							height={24}
							unoptimized
						/>
						{award.name}
					</a>
				);
			})}
		</nav>
	);
}
