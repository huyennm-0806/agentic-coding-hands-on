type SectionLabelProps = {
	text: string;
	required?: boolean;
};

/** Reusable section label with optional red asterisk for required fields. */
export default function SectionLabel({ text, required }: SectionLabelProps): React.ReactElement {
	return (
		<span
			style={{
				fontSize: 22,
				fontWeight: 700,
				lineHeight: '28px',
				color: '#00101A',
				whiteSpace: 'nowrap',
				width: 156,
				flexShrink: 0,
				paddingTop: 14,
			}}
		>
			{text}
			{required && (
				<span
					style={{
						fontFamily: 'var(--font-noto-sans-jp), Noto Sans JP, sans-serif',
						fontSize: 16,
						fontWeight: 700,
						color: '#CF1322',
						marginLeft: 2,
					}}
				>
					*
				</span>
			)}
		</span>
	);
}
