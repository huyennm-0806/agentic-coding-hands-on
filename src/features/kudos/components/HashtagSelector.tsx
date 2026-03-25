'use client';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';
import { useEffect, useRef, useState } from 'react';

import { HASHTAG_LIST, MAX_HASHTAGS } from '../constants';
import type { HashtagItem } from '../types';
import SectionLabel from './SectionLabel';

type HashtagSelectorProps = {
	selectedHashtags: HashtagItem[];
	onHashtagsChange: (hashtags: HashtagItem[]) => void;
	error?: string;
};

/** Multi-select hashtag dropdown with chips display. */
export default function HashtagSelector({
	selectedHashtags,
	onHashtagsChange,
	error,
}: HashtagSelectorProps): React.ReactElement {
	const { t } = useI18n();
	const [isOpen, setIsOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);

	/* Close on outside click */
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent): void => {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const isSelected = (item: HashtagItem): boolean =>
		selectedHashtags.some((h) => h.id === item.id);

	const toggleHashtag = (item: HashtagItem): void => {
		if (isSelected(item)) {
			onHashtagsChange(selectedHashtags.filter((h) => h.id !== item.id));
		} else if (selectedHashtags.length < MAX_HASHTAGS) {
			onHashtagsChange([...selectedHashtags, item]);
		}
	};

	const removeHashtag = (id: number): void => {
		onHashtagsChange(selectedHashtags.filter((h) => h.id !== id));
	};

	return (
		<div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, width: '100%' }}>
			<SectionLabel text={t('kudoForm.hashtag.label')} required />
			<div ref={containerRef} style={{ position: 'relative', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
				{/* Add button */}
				<button
					type="button"
					onClick={() => setIsOpen(!isOpen)}
					style={{
						width: 116,
						height: 48,
						padding: '4px 8px',
						background: '#FFF',
						border: `1px solid ${error ? '#CF1322' : '#998C5F'}`,
						borderRadius: 8,
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 4,
						cursor: 'pointer',
						fontFamily: 'inherit',
					}}
				>
					<span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
						<Icon name="Plus" size={16} alt="" />
						<span style={{ fontSize: 14, fontWeight: 700, color: '#00101A' }}>{t('kudoForm.hashtag.label')}</span>
					</span>
					<span style={{ fontSize: 11, fontWeight: 700, color: '#999', letterSpacing: '0.5px' }}>
						{t('kudoForm.hashtag.maxCount', { max: String(MAX_HASHTAGS) })}
					</span>
				</button>

				{/* Selected chips */}
				{selectedHashtags.map((tag) => (
					<span
						key={tag.id}
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 4,
							padding: '4px 10px',
							background: '#FFF',
							border: '1px solid #998C5F',
							borderRadius: 8,
							fontSize: 14,
							fontWeight: 700,
							color: '#00101A',
						}}
					>
						{tag.name}
						<button
							type="button"
							onClick={() => removeHashtag(tag.id)}
							style={{
								background: 'none',
								border: 'none',
								cursor: 'pointer',
								padding: 0,
								display: 'flex',
								alignItems: 'center',
							}}
						>
							<Icon name="Close" size={14} alt={t('kudoForm.hashtag.removeTag', { name: tag.name })} />
						</button>
					</span>
				))}

				{/* Dropdown */}
				{isOpen && (
					<div
						role="listbox"
						aria-multiselectable="true"
						style={{
							position: 'absolute',
							top: '100%',
							left: 0,
							marginTop: 4,
							width: 318,
							background: 'var(--color-dropdown-bg)',
							border: '1px solid #998C5F',
							borderRadius: 8,
							padding: 6,
							display: 'flex',
							flexDirection: 'column',
							zIndex: 10,
						}}
					>
						{HASHTAG_LIST.map((item) => {
							const selected = isSelected(item);
							const atLimit = selectedHashtags.length >= MAX_HASHTAGS && !selected;
							return (
								<button
									key={item.id}
									type="button"
									role="option"
									aria-selected={selected}
									onClick={() => !atLimit && toggleHashtag(item)}
									style={{
										width: '100%',
										height: 40,
										padding: '0 16px',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'space-between',
										gap: 2,
										background: selected ? 'rgba(255,234,158,0.2)' : 'transparent',
										borderRadius: selected ? 2 : 0,
										border: 'none',
										cursor: atLimit ? 'not-allowed' : 'pointer',
										opacity: atLimit ? 0.5 : 1,
										fontFamily: 'inherit',
										fontSize: 16,
										fontWeight: 700,
										lineHeight: '24px',
										letterSpacing: '0.15px',
										color: '#FFF',
										textAlign: 'left',
									}}
									onMouseEnter={(e) => {
										if (!selected && !atLimit) {
											e.currentTarget.style.background = 'rgba(255,234,158,0.1)';
										}
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.background = selected
											? 'rgba(255,234,158,0.2)'
											: 'transparent';
									}}
								>
									<span>{item.name}</span>
									{selected && <Icon name="Checkmark" size={24} alt={t('kudoForm.hashtag.selected')} />}
								</button>
							);
						})}
					</div>
				)}

				{error && (
					<span
						aria-live="polite"
						style={{
							fontSize: 14,
							fontWeight: 700,
							color: '#CF1322',
							width: '100%',
						}}
					>
						{error}
					</span>
				)}
			</div>
		</div>
	);
}
