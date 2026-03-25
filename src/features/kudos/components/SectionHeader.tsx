'use client';

type SectionHeaderProps = {
	caption: string;
	title: string;
	children?: React.ReactNode;
};

/** Section header with caption, full-width divider, and title + optional right-side controls. */
export default function SectionHeader({ caption, title, children }: SectionHeaderProps): React.ReactElement {
	return (
		<div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
			<span
				style={{
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontWeight: 700,
					fontSize: 24,
					lineHeight: '32px',
					letterSpacing: '0.1px',
					color: '#FFFFFF',
				}}
			>
				{caption}
			</span>
			<div
				style={{
					width: '100%',
					height: 1,
					backgroundColor: '#2E3940',
					marginTop: 8,
					marginBottom: 16,
				}}
			/>
			<div
				style={{
					display: 'flex',
					alignItems: 'flex-end',
					justifyContent: 'space-between',
					gap: 16,
				}}
			>
				<span
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontWeight: 700,
						fontSize: 45,
						lineHeight: '52px',
						letterSpacing: '-0.25px',
						color: '#FFEA9E',
						fontStyle: 'italic',
						textTransform: 'uppercase',
					}}
				>
					{title}
				</span>
				{children}
			</div>
		</div>
	);
}
