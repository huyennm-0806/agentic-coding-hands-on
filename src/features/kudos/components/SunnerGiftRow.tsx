'use client';

import React from 'react';

type SunnerGiftRowProps = {
	name: string;
	avatarUrl: string | null;
	description: string;
};

export default function SunnerGiftRow({ name, avatarUrl, description }: SunnerGiftRowProps): React.ReactElement {
	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'row',
				gap: 12,
				alignItems: 'center',
			}}
		>
			{/* Avatar */}
			{avatarUrl ? (
				<img
					src={avatarUrl}
					alt={name}
					style={{
						width: 40,
						height: 40,
						borderRadius: '50%',
						objectFit: 'cover',
						flexShrink: 0,
					}}
				/>
			) : (
				<div
					style={{
						width: 40,
						height: 40,
						borderRadius: '50%',
						backgroundColor: '#2E3940',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						flexShrink: 0,
					}}
				>
					<span
						style={{
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							fontWeight: 700,
							fontSize: 16,
							color: '#FFFFFF',
						}}
					>
						{name.charAt(0).toUpperCase()}
					</span>
				</div>
			)}

			{/* Name + description */}
			<div style={{ display: 'flex', flexDirection: 'column' }}>
				<span
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontWeight: 700,
						fontSize: 14,
						color: '#FFEA9E',
					}}
				>
					{name}
				</span>
				<span
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontWeight: 400,
						fontSize: 12,
						color: 'rgba(255,255,255,0.6)',
					}}
				>
					{description}
				</span>
			</div>
		</div>
	);
}
