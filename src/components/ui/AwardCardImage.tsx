'use client';

import Image from 'next/image';
import React, { useState } from 'react';

type AwardCardImageProps = {
	src: string;
	alt: string;
	name: string;
};

const BADGE_BG = '/assets/homepage/awards/award-badge-bg.png';

/**
 * Client Component — renders the award card image as a two-layer composite:
 * 1. Shared circular badge frame background (award-badge-bg.png)
 * 2. Award-specific text artwork centered on top
 */
export default function AwardCardImage({
	src,
	alt,
	name,
}: AwardCardImageProps): React.ReactElement {
	const [hasError, setHasError] = useState(false);

	if (hasError) {
		return (
			<div
				className="flex items-center justify-center"
				style={{
					width: 336,
					height: 336,
					border: '0.955px solid #FFEA9E',
					borderRadius: 24,
					background: 'rgba(0,16,26,0.8)',
					boxShadow: '0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287',
				}}
				aria-label={alt}
			>
				<span
					style={{
						fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
						fontSize: 16,
						fontWeight: 400,
						color: '#FFEA9E',
						textAlign: 'center',
						padding: '0 16px',
					}}
				>
					{name}
				</span>
			</div>
		);
	}

	return (
		<div
			style={{
				position: 'relative',
				width: 336,
				height: 336,
				border: '0.955px solid #FFEA9E',
				borderRadius: 24,
				overflow: 'hidden',
				boxShadow: '0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287',
				flexShrink: 0,
			}}
		>
			{/* Layer 1: shared circular badge frame */}
			<Image
				src={BADGE_BG}
				alt=""
				fill
				sizes="336px"
				style={{ objectFit: 'cover' }}
				aria-hidden="true"
			/>

			{/* Layer 2: award-specific text artwork, centered */}
			<Image
				src={src}
				alt={alt}
				fill
				sizes="336px"
				onError={() => setHasError(true)}
				style={{ objectFit: 'contain', padding: '20% 10% 30%' }}
			/>
		</div>
	);
}
