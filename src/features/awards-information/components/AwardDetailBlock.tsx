'use client';

import Image from 'next/image';
import React from 'react';

import AwardCardImage from '@/components/ui/AwardCardImage';
import type { AwardCategory } from '@/features/homepage/types';
import { getAwardKeyPrefix } from '@/libs/i18n/award-keys';
import { useI18n } from '@/libs/i18n';

type AwardDetailBlockProps = {
	award: AwardCategory;
	isLast?: boolean;
};

/**
 * Client Component — full detail block for a single award category.
 * Layout matches Figma: flex-col with inner row (image + content), then bottom divider.
 */
export default function AwardDetailBlock({
	award,
	isLast = false,
}: AwardDetailBlockProps): React.ReactElement {
	const { t } = useI18n();
	const keyPrefix = getAwardKeyPrefix(award.slug);
	const countDisplay = String(award.count).padStart(2, '0');

	const name = keyPrefix ? t(`${keyPrefix}.name`) : award.name;
	const description = keyPrefix ? t(`${keyPrefix}.description`) : award.description;
	const countUnit = keyPrefix ? t(`${keyPrefix}.countUnit`) : award.countUnit;
	const prizeValue = keyPrefix ? t(`${keyPrefix}.prizeValue`) : award.prizeValue;
	const prizeValueSuffix = keyPrefix && award.prizeValueSuffix ? t(`${keyPrefix}.prizeValueSuffix`) : award.prizeValueSuffix;
	const prizeValueTeam = keyPrefix && award.prizeValueTeam ? t(`${keyPrefix}.prizeValueTeam`) : award.prizeValueTeam;
	const prizeValueTeamSuffix = keyPrefix && award.prizeValueTeamSuffix ? t(`${keyPrefix}.prizeValueTeamSuffix`) : award.prizeValueTeamSuffix;

	return (
		<section
			id={award.slug}
			aria-labelledby={`award-title-${award.slug}`}
			className="flex flex-col"
			style={{ gap: 80 }}
		>
			{/* Main row: Image left + Content right */}
			<div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
					{/* Left: Award image */}
					<AwardCardImage
						src={award.imageUrl}
						alt={t('awards.awardImageAlt', { name })}
						name={name}
					/>

					{/* Right: Award details */}
					<div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
						{/* Title + Description block */}
						<div
							style={{
								display: 'flex',
								flexDirection: 'column',
								gap: 24,
								maxWidth: 480,
							}}
						>
							{/* Award title with icon */}
							<div
								style={{
									display: 'flex',
									flexDirection: 'row',
									alignItems: 'center',
									gap: 16,
								}}
							>
								<Image
									src="/assets/homepage/icons/target.svg"
									alt=""
									width={24}
									height={24}
									unoptimized
								/>
								<h2
									id={`award-title-${award.slug}`}
									style={{
										fontFamily:
											'var(--font-montserrat), Montserrat, sans-serif',
										fontSize: 24,
										fontWeight: 700,
										color: '#FFEA9E',
										margin: 0,
										lineHeight: '32px',
									}}
								>
									{name}
								</h2>
							</div>

							{/* Description */}
							<p
								style={{
									fontFamily:
										'var(--font-montserrat), Montserrat, sans-serif',
									fontSize: 16,
									fontWeight: 700,
									color: '#FFFFFF',
									margin: 0,
									lineHeight: '24px',
									letterSpacing: '0.5px',
									textAlign: 'justify',
									maxWidth: 480,
								}}
							>
								{description}
							</p>
						</div>

						{/* Divider */}
						<div
							style={{ height: 1, background: '#2E3940', maxWidth: 480 }}
						/>

						{/* Count section */}
						<div
							style={{
								display: 'flex',
								flexDirection: 'row',
								alignItems: 'center',
								gap: 16,
								flexWrap: 'wrap',
							}}
						>
							<Image
								src="/assets/homepage/icons/diamond.svg"
								alt=""
								width={24}
								height={24}
								unoptimized
							/>
							<span
								style={{
									fontFamily:
										'var(--font-montserrat), Montserrat, sans-serif',
									fontSize: 24,
									fontWeight: 700,
									color: '#FFEA9E',
									lineHeight: '32px',
								}}
							>
								{t('awards.awardCount')}
							</span>
							<div
								style={{
									display: 'flex',
									flexDirection: 'row',
									alignItems: 'center',
									gap: 8,
								}}
							>
								<span
									style={{
										fontFamily:
											'var(--font-montserrat), Montserrat, sans-serif',
										fontSize: 36,
										fontWeight: 700,
										color: '#FFFFFF',
										lineHeight: '44px',
									}}
								>
									{countDisplay}
								</span>
								<span
									style={{
										fontFamily:
											'var(--font-montserrat), Montserrat, sans-serif',
										fontSize: 14,
										fontWeight: 700,
										color: '#FFFFFF',
										lineHeight: '20px',
										letterSpacing: '0.1px',
									}}
								>
									{countUnit}
								</span>
							</div>
						</div>

						{/* Divider */}
						<div
							style={{ height: 1, background: '#2E3940', maxWidth: 480 }}
						/>

						{/* Prize value section */}
						<PrizeValueSection
							label={t('awards.prizeValueLabel')}
							value={prizeValue}
							suffix={prizeValueSuffix}
						/>

						{/* Signature 2025: dual prize values with "Or" */}
						{prizeValueTeam && (
							<>
								<span
									style={{
										fontFamily:
											'var(--font-montserrat), Montserrat, sans-serif',
										fontSize: 14,
										fontWeight: 700,
										color: '#2E3940',
										lineHeight: '20px',
									}}
								>
									{t('awards.or')}
								</span>
								<PrizeValueSection
									label={t('awards.prizeValueLabel')}
									value={prizeValueTeam}
									suffix={prizeValueTeamSuffix}
								/>
							</>
						)}
				</div>
			</div>
			{/* Bottom divider between award blocks */}
			{!isLast && (
				<div
					style={{
						height: 1,
						background: '#2E3940',
						width: '100%',
						maxWidth: 853,
					}}
				/>
			)}
		</section>
	);
}

function PrizeValueSection({
	label,
	value,
	suffix,
}: {
	label: string;
	value: string;
	suffix?: string;
}): React.ReactElement {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
			{/* Icon + Label row */}
			<div
				style={{
					display: 'flex',
					flexDirection: 'row',
					alignItems: 'center',
					gap: 16,
				}}
			>
				<Image
					src="/assets/homepage/icons/license.svg"
					alt=""
					width={24}
					height={24}
					unoptimized
				/>
				<span
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 24,
						fontWeight: 700,
						color: '#FFEA9E',
						lineHeight: '32px',
					}}
				>
					{label}
				</span>
			</div>
			{/* Value */}
			<span
				style={{
					fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
					fontSize: 36,
					fontWeight: 700,
					color: '#FFFFFF',
					lineHeight: '44px',
				}}
			>
				{value}
			</span>
			{/* Suffix */}
			{suffix && (
				<span
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 14,
						fontWeight: 700,
						color: '#FFFFFF',
						lineHeight: '20px',
						letterSpacing: '0.1px',
					}}
				>
					{suffix}
				</span>
			)}
		</div>
	);
}
