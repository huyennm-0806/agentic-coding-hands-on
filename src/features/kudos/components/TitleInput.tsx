'use client';

import { useI18n } from '@/libs/i18n';

import { MAX_TITLE_LENGTH } from '../constants';
import SectionLabel from './SectionLabel';

type TitleInputProps = {
	value: string;
	onChange: (value: string) => void;
	error?: string;
};

/** "Danh hieu" text input with placeholder, hint text, and 100-char limit. */
export default function TitleInput({ value, onChange, error }: TitleInputProps): React.ReactElement {
	const { t } = useI18n();
	return (
		<div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, width: '100%' }}>
			<SectionLabel text={t('kudoForm.titleField.label')} required />
			<div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
				<input
					type="text"
					value={value}
					onChange={(e) => {
						if (e.target.value.length <= MAX_TITLE_LENGTH) {
							onChange(e.target.value);
						}
					}}
					placeholder={t('kudoForm.titleField.placeholder')}
					maxLength={MAX_TITLE_LENGTH}
					aria-required="true"
					aria-invalid={!!error}
					style={{
						width: '100%',
						padding: '16px 24px',
						background: '#FFF',
						border: `1px solid ${error ? '#CF1322' : '#998C5F'}`,
						borderRadius: 8,
						fontFamily: 'inherit',
						fontSize: 16,
						fontWeight: 700,
						lineHeight: '24px',
						letterSpacing: '0.15px',
						color: '#00101A',
						outline: 'none',
					}}
					onFocus={(e) => {
						if (!error) e.currentTarget.style.borderColor = '#FFEA9E';
					}}
					onBlur={(e) => {
						if (!error) e.currentTarget.style.borderColor = '#998C5F';
					}}
				/>
				{error ? (
					<span
						aria-live="polite"
						style={{ fontSize: 14, fontWeight: 700, color: '#CF1322', marginTop: 4 }}
					>
						{error}
					</span>
				) : (
					<span
						style={{
							fontSize: 16,
							fontWeight: 700,
							lineHeight: '24px',
							letterSpacing: '0.15px',
							color: '#999',
							marginTop: 4,
						}}
					>
						{t('kudoForm.titleField.hint1')}
						<br />
						{t('kudoForm.titleField.hint2')}
					</span>
				)}
			</div>
		</div>
	);
}
