'use client';

import Image from 'next/image';
import React from 'react';

import { useI18n } from '@/libs/i18n';

/**
 * ROOT FURTHER content block with logo and descriptive paragraphs.
 * Design spec: Node ID 5001:14827.
 * Width: 1152px, padding: 120px 104px, gap: 32px.
 */
export default function RootFurtherContent(): React.ReactElement {
	const { t, locale } = useI18n();

	const prefix = locale === 'en' ? 'rootFurther.en' : 'rootFurther.vi';
	const paragraphKeys = locale === 'en'
		? [`${prefix}.p1`, `${prefix}.p2`, `${prefix}.p3`]
		: [`${prefix}.p1`, `${prefix}.p2`, `${prefix}.p3`, `${prefix}.p4`, `${prefix}.p5`];
	const quoteKey = `${prefix}.quote`;

	return (
		<section
			aria-label="ROOT FURTHER"
			style={{
				width: '100%',
				maxWidth: 1152,
				margin: '0 auto',
				padding: '120px 104px',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				gap: 32,
				borderRadius: 8,
			}}
		>
			{/* ROOT FURTHER text logo (290×134px) */}
			<div style={{ display: 'flex', justifyContent: 'center' }}>
				<Image
					src="/assets/homepage/images/root-further-content-logo.png"
					alt="ROOT FURTHER"
					width={290}
					height={134}
				/>
			</div>

			{/* Content paragraphs */}
			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: 32,
					width: '100%',
				}}
			>
				{/* First paragraph */}
				{paragraphKeys.slice(0, 1).map((key) => (
					<p
						key={key}
						style={{
							fontSize: 24,
							fontWeight: 700,
							lineHeight: '32px',
							color: '#FFFFFF',
							fontFamily: 'var(--font-montserrat, sans-serif)',
							textAlign: 'justify',
							margin: 0,
						}}
					>
						{t(key)}
					</p>
				))}

				{/* Centered quote */}
				<p
					style={{
						fontSize: 20,
						fontWeight: 700,
						lineHeight: '32px',
						letterSpacing: '0px',
						color: '#FFFFFF',
						fontFamily: 'var(--font-montserrat, sans-serif)',
						textAlign: 'center',
						margin: 0,
						whiteSpace: 'pre-line',
					}}
				>
					{t(quoteKey)}
				</p>

				{/* Remaining paragraphs */}
				{paragraphKeys.slice(1).map((key) => (
					<p
						key={key}
						style={{
							fontSize: 24,
							fontWeight: 700,
							lineHeight: '32px',
							color: '#FFFFFF',
							fontFamily: 'var(--font-montserrat, sans-serif)',
							textAlign: 'justify',
							margin: 0,
						}}
					>
						{t(key)}
					</p>
				))}
			</div>
		</section>
	);
}
