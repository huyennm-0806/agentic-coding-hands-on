'use client';

import { useI18n } from '@/libs/i18n';
import { useEffect, useRef, useState } from 'react';

import type { DepartmentItem } from '../types/live-board';

type DepartmentFilterProps = {
	selected: number | null;
	onSelect: (id: number | null) => void;
	departments: DepartmentItem[];
};

/** Single-select department filter dropdown for the Kudos Live Board highlight section. */
export default function DepartmentFilter({
	selected,
	onSelect,
	departments,
}: DepartmentFilterProps): React.ReactElement {
	const { t } = useI18n();
	const [isOpen, setIsOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);

	const selectedItem = selected !== null ? departments.find((d) => d.id === selected) : null;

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

	/* Close on Escape */
	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent): void => {
			if (e.key === 'Escape') setIsOpen(false);
		};
		document.addEventListener('keydown', handleKeyDown);
		return () => document.removeEventListener('keydown', handleKeyDown);
	}, []);

	return (
		<div ref={containerRef} style={{ position: 'relative' }}>
			{/* Trigger button */}
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				style={{
					display: 'flex',
					alignItems: 'center',
					gap: 8,
					height: 48,
					padding: '0 16px',
					borderRadius: 4,
					border: `1px solid ${selectedItem ? '#998C5F' : '#2E3940'}`,
					background: 'transparent',
					cursor: 'pointer',
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontWeight: 700,
					fontSize: 16,
					color: '#FFFFFF',
					whiteSpace: 'nowrap',
				}}
			>
				<span>{selectedItem ? selectedItem.name : t('kudosLive.highlight.deptFilterLabel')}</span>
				<svg
					width="16"
					height="16"
					viewBox="0 0 16 16"
					fill="none"
					aria-hidden="true"
					style={{
						transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
						transition: 'transform 0.2s',
					}}
				>
					<path
						d="M4 6l4 4 4-4"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</button>

			{/* Dropdown panel */}
			{isOpen && (
				<div
					role="listbox"
					style={{
						position: 'absolute',
						right: 0,
						top: '100%',
						marginTop: 4,
						border: '1px solid #998C5F',
						backgroundColor: '#00070C',
						borderRadius: 8,
						padding: 6,
						display: 'flex',
						flexDirection: 'column',
						zIndex: 50,
						minWidth: 240,
						maxHeight: 400,
						overflowY: 'auto',
					}}
				>
					{departments.map((item) => {
						const isSelected = item.id === selected;
						return (
							<button
								key={item.id}
								type="button"
								role="option"
								aria-selected={isSelected}
								onClick={() => {
									onSelect(isSelected ? null : item.id);
									setIsOpen(false);
								}}
								style={{
									width: '100%',
									height: 56,
									padding: '0 16px',
									display: 'flex',
									alignItems: 'center',
									background: isSelected ? 'rgba(255,234,158,0.1)' : 'transparent',
									borderRadius: 4,
									border: 'none',
									cursor: 'pointer',
									fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
									fontWeight: 700,
									fontSize: 16,
									color: '#FFFFFF',
									textAlign: 'left',
									flexShrink: 0,
									textShadow: isSelected
										? '0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287'
										: 'none',
								}}
								onMouseEnter={(e) => {
									if (!isSelected) {
										e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
									}
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.background = isSelected
										? 'rgba(255,234,158,0.1)'
										: 'transparent';
								}}
							>
								{item.name}
							</button>
						);
					})}
				</div>
			)}
		</div>
	);
}
