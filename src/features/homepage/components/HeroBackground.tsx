import Image from 'next/image';
import React from 'react';

/**
 * Server Component — homepage-specific hero background with keyvisual image
 * and gradient overlay. Distinct from login KeyVisualBackground.
 */
export default function HeroBackground(): React.ReactElement {
	return (
		<div
			aria-hidden="true"
			style={{
				position: 'absolute',
				inset: 0,
				width: '100%',
				height: '100%',
				zIndex: 0,
			}}
		>
			{/* Background image */}
			<Image
				src="/assets/homepage/images/hero-bg.jpg"
				alt=""
				fill
				priority
				style={{ objectFit: 'cover', objectPosition: 'center' }}
			/>

			{/* Gradient overlay — homepage-specific, per design-style.md */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background:
						'linear-gradient(12deg, #00101A 23.7%, rgba(0,18,29,0.46) 38.34%, rgba(0,19,32,0.00) 48.92%)',
					zIndex: 1,
				}}
			/>
		</div>
	);
}
