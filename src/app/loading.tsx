import React from 'react';

/**
 * Full-page loading skeleton with animate-pulse placeholders.
 * Shown while the homepage Server Component is rendering.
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

			{/* Hero skeleton */}
			<div
				className="animate-pulse"
				style={{
					padding: '96px 144px',
					display: 'flex',
					flexDirection: 'column',
					gap: 40,
				}}
			>
				{/* Logo placeholder */}
				<div style={{ width: 451, height: 200, borderRadius: 8, background: 'rgba(255,255,255,0.05)' }} />

				{/* Countdown placeholder */}
				<div style={{ display: 'flex', gap: 40 }}>
					{[0, 1, 2].map((i) => (
						<div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center' }}>
							<div style={{ display: 'flex', gap: 14 }}>
								<div style={{ width: 51, height: 82, borderRadius: 8, background: 'rgba(255,255,255,0.1)' }} />
								<div style={{ width: 51, height: 82, borderRadius: 8, background: 'rgba(255,255,255,0.1)' }} />
							</div>
							<div style={{ width: 80, height: 24, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
						</div>
					))}
				</div>
			</div>

			{/* Awards grid skeleton */}
			<div
				className="animate-pulse"
				style={{
					padding: '0 144px 96px',
					display: 'flex',
					flexDirection: 'column',
					gap: 80,
				}}
			>
				{/* Section header */}
				<div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
					<div style={{ width: 280, height: 32, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
					<div style={{ width: '100%', height: 1, background: 'rgba(46,57,64,0.6)' }} />
					<div style={{ width: 400, height: 64, borderRadius: 4, background: 'rgba(255,234,158,0.1)' }} />
				</div>

				{/* Awards row 1 */}
				<div style={{ display: 'flex', gap: 80 }}>
					{[0, 1, 2].map((i) => (
						<div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1 }}>
							<div style={{ width: '100%', aspectRatio: '1', borderRadius: 24, background: 'rgba(255,255,255,0.05)' }} />
							<div style={{ width: '70%', height: 32, borderRadius: 4, background: 'rgba(255,234,158,0.1)' }} />
							<div style={{ width: '100%', height: 48, borderRadius: 4, background: 'rgba(255,255,255,0.05)' }} />
						</div>
					))}
				</div>

				{/* Awards row 2 */}
				<div style={{ display: 'flex', gap: 80 }}>
					{[0, 1, 2].map((i) => (
						<div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 24, flex: 1 }}>
							<div style={{ width: '100%', aspectRatio: '1', borderRadius: 24, background: 'rgba(255,255,255,0.05)' }} />
							<div style={{ width: '70%', height: 32, borderRadius: 4, background: 'rgba(255,234,158,0.1)' }} />
							<div style={{ width: '100%', height: 48, borderRadius: 4, background: 'rgba(255,255,255,0.05)' }} />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
