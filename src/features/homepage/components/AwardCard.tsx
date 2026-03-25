'use client';

import Link from 'next/link';
import React from 'react';

import type { AwardCategory } from '@/features/homepage/types';
import { getAwardKeyPrefix } from '@/libs/i18n/award-keys';
import { useI18n } from '@/libs/i18n';

import AwardCardImage from '@/components/ui/AwardCardImage';

type AwardCardProps = {
	award: AwardCategory;
};

/**
 * Client Component — renders a single award category card.
 * Uses i18n for translated award name/description when available.
 */
export default function AwardCard({ award }: AwardCardProps): React.ReactElement {
	const { t } = useI18n();
	const keyPrefix = getAwardKeyPrefix(award.slug);

	const name = keyPrefix ? t(`${keyPrefix}.name`) : award.name;
	const description = keyPrefix ? t(`${keyPrefix}.description`) : award.description;

	return (
		<article
			className="group flex flex-col"
			style={{
				width: 336,
				gap: 24,
				alignItems: 'flex-start',
			}}
			tabIndex={0}
			aria-label={t('awards.awardAriaLabel', { name })}
		>
			<AwardCardImage
				src={award.imageUrl}
				alt={t('awards.awardImageAlt', { name })}
				name={name}
			/>

			<div className="flex flex-col" style={{ gap: 4, width: '100%' }}>
				<h3
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 24,
						fontWeight: 400,
						lineHeight: '32px',
						color: '#FFEA9E',
						margin: 0,
					}}
				>
					{name}
				</h3>

				<p
					className="line-clamp-2"
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 16,
						fontWeight: 400,
						lineHeight: '24px',
						letterSpacing: '0.5px',
						color: '#FFFFFF',
						margin: 0,
						overflow: 'hidden',
						display: '-webkit-box',
						WebkitLineClamp: 2,
						WebkitBoxOrient: 'vertical',
					}}
				>
					{description}
				</p>

				<Link
					href={`/awards-information#${award.slug}`}
					aria-label={t('awards.viewDetailAriaLabel', { name })}
					className="inline-flex items-center gap-2 transition-colors focus-visible:outline-none"
					style={{
						padding: '16px 0',
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 16,
						fontWeight: 500,
						lineHeight: '24px',
						letterSpacing: '0.15px',
						color: '#FFFFFF',
						textDecoration: 'none',
					}}
					onMouseEnter={undefined}
				>
					<span className="hover-chi-tiet group-focus-within:text-[#FFEA9E]">
						{t('awards.detail')}
					</span>
					<svg
						width={24}
						height={24}
						viewBox="0 0 24 24"
						fill="none"
						aria-hidden="true"
					>
						<path
							d="M7 17L17 7M17 7H7M17 7V17"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</Link>
			</div>
		</article>
	);
}
