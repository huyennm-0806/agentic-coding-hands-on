'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

import { useI18n } from '@/libs/i18n';

/**
 * Homepage footer with SAA logo, nav links, and copyright text.
 * Design spec: Node ID 5001:14800.
 * padding: 40px 90px, border-top: 1px solid #2E3940.
 */
export default function HomepageFooter(): React.ReactElement {
	const pathname = usePathname();
	const { t } = useI18n();

	const navLinks = [
		{ href: '/', label: t('nav.aboutSaa') },
		{ href: '/awards-information', label: t('nav.awardsInformation') },
		{ href: '/kudos', label: t('nav.sunKudos') },
		{ href: '#', label: t('nav.communityStandards') },
	];

	return (
		<footer
			style={{
				width: '100%',
				padding: '40px 90px',
				background: '#00101A',
				borderTop: '1px solid #2E3940',
				display: 'flex',
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
			}}
		>
			{/* Left group: Logo + Nav */}
			<div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 80 }}>
				{/* SAA Logo 69×64 */}
				<Link
					href="/"
					aria-label={t('header.homeAriaLabel')}
					className="focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2 rounded"
				>
					<Image
						src="/assets/homepage/logos/saa-logo-footer.png"
						alt={t('header.logoAlt')}
						width={69}
						height={64}
					/>
				</Link>

				{/* Nav links */}
				<nav
					aria-label={t('nav.footerNavigation')}
					style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 48 }}
				>
					{navLinks.map(({ href, label }) => {
						const isActive = href !== '#' && pathname === href;
						return (
							<Link
								key={href + label}
								href={href}
								style={{
									padding: 16,
									fontSize: 16,
									fontWeight: 700,
									lineHeight: '24px',
									letterSpacing: '0.15px',
									color: isActive ? '#FFEA9E' : '#FFFFFF',
									fontFamily: 'var(--font-montserrat, sans-serif)',
									textDecoration: 'none',
									borderRadius: 4,
									borderBottom: isActive ? '1px solid #FFEA9E' : undefined,
								}}
								className="hover:bg-btn-secondary-bg active:bg-btn-secondary-bg focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2 transition-colors"
							>
								{label}
							</Link>
						);
					})}
				</nav>
			</div>

			{/* Right: Copyright */}
			<p
				style={{
					fontSize: 16,
					fontWeight: 700,
					lineHeight: '24px',
					color: '#FFFFFF',
					fontFamily: 'var(--font-montserrat-alt, var(--font-montserrat, sans-serif))',
					margin: 0,
					whiteSpace: 'nowrap',
				}}
			>
				{t('footer.copyright')}
			</p>
		</footer>
	);
}
