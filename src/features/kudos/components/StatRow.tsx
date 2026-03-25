'use client';

import React from 'react';

type StatRowProps = {
	label: string;
	value: number;
	icon?: React.ReactNode;
	multiplier?: number | null;
};

const formatter = new Intl.NumberFormat('vi-VN');

export default function StatRow({ label, value, icon, multiplier }: StatRowProps): React.ReactElement {
	return (
		<div
			role="listitem"
			style={{
				display: 'flex',
				flexDirection: 'row',
				justifyContent: 'space-between',
				alignItems: 'center',
				height: 32,
			}}
		>
			<span
				style={{
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontWeight: 400,
					fontSize: 14,
					color: '#FFFFFF',
				}}
			>
				{label}
			</span>

			<span
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: 6,
				}}
			>
				{icon && (
					<span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
						{icon}
						{multiplier != null && (
							<span
								style={{
									fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
									fontWeight: 700,
									fontSize: 10,
									color: '#FFEA9E',
									position: 'absolute',
									top: -4,
									right: -10,
								}}
							>
								x{multiplier}
							</span>
						)}
					</span>
				)}
				<span
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontWeight: 700,
						fontSize: 24,
						color: '#FFFFFF',
					}}
				>
					{formatter.format(value)}
				</span>
			</span>
		</div>
	);
}
