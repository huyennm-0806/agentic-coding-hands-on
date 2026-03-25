'use client';

import Link from 'next/link';
import React, { useEffect } from 'react';

type ErrorProps = {
	error: Error & { digest?: string };
	reset: () => void;
};

/**
 * Brand-aesthetic error boundary for the Awards Information page.
 * Shows "Đã có lỗi xảy ra" with a retry button and home link.
 */
export default function Error({ error, reset }: ErrorProps): React.ReactElement {
	useEffect(() => {
		if (process.env.NODE_ENV !== 'production') {
			process.stdout?.write?.(
				JSON.stringify({
					level: 'error',
					message: error.message,
					digest: error.digest,
					timestamp: new Date().toISOString(),
				}) + '\n',
			);
		}
	}, [error]);

	return (
		<div
			style={{
				background: '#00101A',
				minHeight: '100vh',
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				color: '#FFFFFF',
				gap: 24,
				padding: '0 24px',
				textAlign: 'center',
			}}
		>
			{/* SAA gold accent line */}
			<div
				style={{
					width: 80,
					height: 4,
					background: '#FFEA9E',
					borderRadius: 2,
					boxShadow: '0 0 12px #FAE287',
				}}
			/>

			<h1
				style={{
					fontSize: 32,
					fontWeight: 700,
					fontFamily: 'var(--font-montserrat, sans-serif)',
					color: '#FFFFFF',
					margin: 0,
				}}
			>
				Đã có lỗi xảy ra
			</h1>

			<p
				style={{
					fontSize: 16,
					fontWeight: 400,
					fontFamily: 'var(--font-montserrat, sans-serif)',
					color: 'rgba(255,255,255,0.7)',
					maxWidth: 480,
					margin: 0,
				}}
			>
				Trang không thể tải được vào lúc này. Vui lòng thử lại.
			</p>

			<button
				type="button"
				onClick={reset}
				style={{
					padding: '16px 24px',
					background: '#FFEA9E',
					borderRadius: 8,
					fontSize: 16,
					fontWeight: 700,
					color: '#00101A',
					fontFamily: 'var(--font-montserrat, sans-serif)',
					border: 'none',
					cursor: 'pointer',
					display: 'flex',
					alignItems: 'center',
					gap: 8,
				}}
				className="hover:bg-[#FFF8E1] active:bg-[#E8C96A] focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2 transition-colors"
			>
				Thử lại
			</button>

			<Link
				href="/"
				style={{
					fontSize: 14,
					color: 'rgba(255,255,255,0.5)',
					fontFamily: 'var(--font-montserrat, sans-serif)',
					textDecoration: 'underline',
				}}
			>
				Quay về trang chủ
			</Link>
		</div>
	);
}
