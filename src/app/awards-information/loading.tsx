import React from 'react';

/**
 * Full-page loading skeleton for the Awards Information page.
 * animate-pulse placeholders matching the awards page layout.
 */
export default function Loading(): React.ReactElement {
	return (
		<div
			style={{
				background: '#00101A',
				minHeight: '100vh',
				color: '#FFFFFF',
			}}
		>
			{/* Header skeleton */}
			<div
				className="animate-pulse"
				style={{
					height: 80,
					background: 'rgba(16,20,23,0.8)',
					display: 'flex',
					alignItems: 'center',
					padding: '0 144px',
					gap: 24,
				}}
			>
				<div style={{ width: 52, height: 48, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
				<div style={{ width: 120, height: 20, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
				<div style={{ width: 140, height: 20, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
				<div style={{ width: 90, height: 20, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
			</div>

			{/* Keyvisual placeholder */}
			<div
				className="animate-pulse"
				style={{
					width: '100%',
					height: 627,
					background: 'rgba(255,255,255,0.03)',
				}}
			/>

			{/* Two-column content placeholder */}
			<div
				className="animate-pulse"
				style={{
					padding: '96px 144px',
					display: 'flex',
					flexDirection: 'row',
					gap: 80,
				}}
			>
				{/* Left nav column */}
				<div
					style={{
						width: 216,
						flexShrink: 0,
						display: 'flex',
						flexDirection: 'column',
						gap: 8,
					}}
				>
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<div
							key={i}
							style={{ width: '100%', height: 40, borderRadius: 4, background: 'rgba(255,255,255,0.07)' }}
						/>
					))}
				</div>

				{/* Right content column */}
				<div
					style={{
						width: 856,
						display: 'flex',
						flexDirection: 'column',
						gap: 80,
					}}
				>
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<div
							key={i}
							style={{
								height: 336,
								borderRadius: 8,
								background: 'rgba(255,255,255,0.05)',
							}}
						/>
					))}
				</div>
			</div>
		</div>
	);
}
