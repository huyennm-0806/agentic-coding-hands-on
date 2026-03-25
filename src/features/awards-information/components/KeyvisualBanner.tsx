import Image from 'next/image';
import React from 'react';

type KeyvisualBannerProps = {
	children?: React.ReactNode;
};

/**
 * Full-width keyvisual banner for the Awards Information page.
 * Background image covers the ROOT FURTHER branding AND the section title area.
 * Per Figma: the Cover gradient sits behind the image (z-order), so we add
 * a bottom gradient overlay to fade the image into the #00101A page background.
 *
 * The image position is calibrated from Figma offset:
 *   background-position: -0.163px -858.967px
 *   background-size: 101.245% 367.889%
 * Which translates to showing the image at ~37% from top.
 */
export default function KeyvisualBanner({
	children,
}: KeyvisualBannerProps): React.ReactElement {
	return (
		<div className="relative w-full overflow-hidden">
			{/* Background image — extends behind all content including section title */}
			<Image
				src="/assets/homepage/images/hero-bg.jpg"
				alt=""
				fill
				style={{ objectFit: 'cover', objectPosition: 'center 65%' }}
				priority
				aria-hidden="true"
			/>

			{/* Bottom gradient — fades the image into the #00101A page background */}
			<div
				aria-hidden="true"
				style={{
					position: 'absolute',
					inset: 0,
					zIndex: 1,
					background:
						'linear-gradient(to bottom, transparent 40%, rgba(0,16,26,0.6) 70%, #00101A 100%)',
				}}
			/>

			{/* Content layer — ROOT FURTHER branding + section title (passed as children) */}
			<div className="relative z-[2] flex flex-col px-4 pb-16 pt-8 sm:px-6 md:px-12 lg:px-36 lg:pb-24 lg:pt-12">
				{/* ROOT FURTHER logo */}
				<div className="mb-6 lg:mb-10">
					<Image
						src="/assets/homepage/images/root-further-content-logo.png"
						alt="ROOT FURTHER"
						width={320}
						height={112}
						className="w-[160px] sm:w-[240px] lg:w-[320px]"
						style={{ objectFit: 'contain', objectPosition: 'left' }}
					/>
				</div>

				{/* Children: section title (Sun* Annual Awards 2025 + Hệ thống giải thưởng SAA 2025) */}
				{children}
			</div>
		</div>
	);
}
