import Image from 'next/image';
import React from 'react';

/**
 * Server Component — prelaunch page background with decorative artwork
 * and gradient overlay. Follows HeroBackground.tsx pattern.
 */
export default function PrelaunchBackground(): React.ReactElement {
	return (
		<div
			aria-hidden="true"
			role="presentation"
			style={{
				position: 'absolute',
				inset: 0,
				width: '100%',
				height: '100%',
				zIndex: 0,
			}}
		>
			<Image
				src="/assets/prelaunch/bg-image.png"
				alt=""
				fill
				priority
				style={{ objectFit: 'cover', objectPosition: 'center' }}
			/>

			{/* Gradient overlay — per design-style.md (18deg angle) */}
			<div
				style={{
					position: 'absolute',
					inset: 0,
					background:
						'linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)',
					zIndex: 1,
				}}
			/>
		</div>
	);
}
