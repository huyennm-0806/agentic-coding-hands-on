'use client';

import { useI18n } from '@/libs/i18n';

type AnonymousCheckboxProps = {
	checked: boolean;
	onChange: (checked: boolean) => void;
};

/** Anonymous toggle checkbox with custom visual styling. */
export default function AnonymousCheckbox({
	checked,
	onChange,
}: AnonymousCheckboxProps): React.ReactElement {
	const { t } = useI18n();
	return (
		<label
			style={{
				display: 'flex',
				alignItems: 'center',
				gap: 12,
				cursor: 'pointer',
			}}
		>
			<div style={{ position: 'relative', width: 24, height: 24 }}>
				<input
					type="checkbox"
					checked={checked}
					onChange={(e) => onChange(e.target.checked)}
					style={{
						position: 'absolute',
						width: 1,
						height: 1,
						padding: 0,
						margin: -1,
						overflow: 'hidden',
						clip: 'rect(0,0,0,0)',
						whiteSpace: 'nowrap',
						border: 0,
					}}
				/>
				<div
					style={{
						width: 24,
						height: 24,
						background: checked ? '#FFEA9E' : '#FFF',
						border: `1px solid ${checked ? '#FFEA9E' : '#999'}`,
						borderRadius: 4,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					{checked && (
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none">
							<path d="M20 6L9 17L4 12" stroke="#00101A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
						</svg>
					)}
				</div>
			</div>
			<span
				style={{
					fontFamily: 'inherit',
					fontSize: 22,
					fontWeight: 700,
					color: '#999',
				}}
			>
				{t('kudoForm.anonymous')}
			</span>
		</label>
	);
}
