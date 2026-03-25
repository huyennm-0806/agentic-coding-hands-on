'use client';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';
import { useEffect, useRef, useState } from 'react';

import useUserSearch from '../hooks/useUserSearch';
import type { Recipient } from '../types';
import SectionLabel from './SectionLabel';

type RecipientSearchProps = {
	value: Recipient | null;
	onChange: (recipient: Recipient | null) => void;
	error?: string;
};

/** Autocomplete search input + dropdown for selecting a Kudo recipient. */
export default function RecipientSearch({
	value,
	onChange,
	error,
}: RecipientSearchProps): React.ReactElement {
	const { t } = useI18n();
	const [query, setQuery] = useState('');
	const [isOpen, setIsOpen] = useState(false);
	const { results, isSearching } = useUserSearch(query);
	const containerRef = useRef<HTMLDivElement>(null);

	/* Close dropdown on outside click */
	useEffect(() => {
		const handleClickOutside = (e: MouseEvent): void => {
			if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const handleSelect = (user: Recipient): void => {
		onChange(user);
		setQuery(user.name);
		setIsOpen(false);
	};

	const handleClear = (): void => {
		onChange(null);
		setQuery('');
	};

	const handleInputChange = (val: string): void => {
		setQuery(val);
		if (value) onChange(null);
		setIsOpen(val.length > 0);
	};

	return (
		<div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, width: '100%' }}>
			<SectionLabel text={t('kudoForm.recipient.label')} required />
			<div ref={containerRef} style={{ flex: 1, position: 'relative' }}>
				<div
					role="combobox"
					aria-expanded={isOpen}
					aria-controls="recipient-listbox"
					aria-haspopup="listbox"
					style={{
						height: 56,
						padding: '16px 24px',
						background: '#FFF',
						border: `1px solid ${error ? '#CF1322' : '#998C5F'}`,
						borderRadius: 8,
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'center',
					}}
				>
					<input
						type="text"
						value={value ? value.name : query}
						onChange={(e) => handleInputChange(e.target.value)}
						onFocus={() => {
							if (query.length > 0 || value) setIsOpen(true);
						}}
						placeholder={t('kudoForm.recipient.placeholder')}
						aria-required="true"
						aria-invalid={!!error}
						style={{
							flex: 1,
							border: 'none',
							outline: 'none',
							fontFamily: 'inherit',
							fontSize: 16,
							fontWeight: 700,
							lineHeight: '24px',
							letterSpacing: '0.15px',
							color: value ? '#00101A' : '#999',
							background: 'transparent',
						}}
					/>
					{value ? (
						<button
							type="button"
							onClick={handleClear}
							style={{
								background: 'none',
								border: 'none',
								cursor: 'pointer',
								padding: 0,
							}}
						>
							<Icon name="Close" size={20} alt={t('kudoForm.recipient.clearSelection')} />
						</button>
					) : (
						<button
							type="button"
							onClick={() => {
								setIsOpen(!isOpen);
								if (!isOpen && query === '') setQuery('');
							}}
							style={{
								background: 'none',
								border: 'none',
								cursor: 'pointer',
								padding: 0,
							}}
						>
							<Icon name="DropdownArrow" size={24} alt={t('kudoForm.recipient.toggleDropdown')} />
						</button>
					)}
				</div>
				{error && (
					<span
						aria-live="polite"
						style={{ fontSize: 14, fontWeight: 700, color: '#CF1322', marginTop: 4, display: 'block' }}
					>
						{error}
					</span>
				)}

				{/* Dropdown results */}
				{isOpen && (
					<ul
						id="recipient-listbox"
						role="listbox"
						style={{
							position: 'absolute',
							top: '100%',
							left: 0,
							right: 0,
							marginTop: 4,
							background: '#FFF',
							border: '1px solid #998C5F',
							borderRadius: 8,
							maxHeight: 240,
							overflowY: 'auto',
							zIndex: 10,
							listStyle: 'none',
							padding: 4,
							margin: 0,
						}}
					>
						{isSearching && (
							<li style={{ padding: '12px 16px', color: '#999', fontWeight: 700, fontSize: 14 }}>
								{t('kudoForm.recipient.searching')}
							</li>
						)}
						{!isSearching && results.length === 0 && query.length > 0 && (
							<li style={{ padding: '12px 16px', color: '#999', fontWeight: 700, fontSize: 14 }}>
								{t('kudoForm.recipient.noResults')}
							</li>
						)}
						{results.map((user) => (
							<li
								key={user.id}
								role="option"
								aria-selected={value?.id === user.id}
								onClick={() => handleSelect(user)}
								style={{
									padding: '10px 16px',
									cursor: 'pointer',
									borderRadius: 4,
									fontWeight: 700,
									fontSize: 14,
									color: '#00101A',
									background: value?.id === user.id ? 'rgba(255,234,158,0.2)' : 'transparent',
								}}
								onMouseEnter={(e) => {
									e.currentTarget.style.background = 'rgba(255,234,158,0.1)';
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.background =
										value?.id === user.id ? 'rgba(255,234,158,0.2)' : 'transparent';
								}}
							>
								<div style={{ fontWeight: 700, fontSize: 14, color: '#00101A' }}>{user.name}</div>
								<div style={{ fontSize: 12, color: '#999' }}>{user.email}</div>
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	);
}
