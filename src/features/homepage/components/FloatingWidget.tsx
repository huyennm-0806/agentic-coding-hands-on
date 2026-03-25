'use client';

import React, { useState } from 'react';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';

type FloatingWidgetProps = {
	onOpenTheLePanel?: () => void;
	onOpenWriteKudo?: () => void;
};

/**
 * Floating Action Button — fixed at bottom-right.
 * Collapsed: rounded-rectangle pill with pen + SAA icons.
 * Expanded: vertical stack of "Thể lệ", "Viết KUDOS", and close button.
 * Design spec: Frame 313:9139.
 */
export default function FloatingWidget({ onOpenTheLePanel, onOpenWriteKudo }: FloatingWidgetProps): React.ReactElement {
	const { t } = useI18n();
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div
			style={{
				position: 'fixed',
				bottom: 24,
				right: 24,
				zIndex: 50,
			}}
		>
			{isOpen ? (
				<div
					role="menu"
					aria-label={t('widget.quickAccess')}
					style={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'flex-end',
						gap: 20,
					}}
				>
					<button
						type="button"
						role="menuitem"
						onClick={() => {
							setIsOpen(false);
							onOpenTheLePanel?.();
						}}
						style={{
							display: 'flex',
							flexDirection: 'row',
							alignItems: 'center',
							gap: 8,
							width: 149,
							height: 64,
							padding: '16px 20px',
							background: '#FFEA9E',
							borderRadius: 4,
							color: '#00101A',
							fontSize: 24,
							fontWeight: 700,
							lineHeight: '32px',
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							textDecoration: 'none',
							cursor: 'pointer',
							border: 'none',
						}}
						className="hover:opacity-90 active:opacity-80 focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
					>
						<Icon name="WidgetSAA" size={24} alt="" />
						<span>{t('widget.rules')}</span>
					</button>

					<button
						type="button"
						role="menuitem"
						onClick={() => {
							setIsOpen(false);
							onOpenWriteKudo?.();
						}}
						style={{
							display: 'flex',
							flexDirection: 'row',
							alignItems: 'center',
							gap: 8,
							width: 214,
							height: 64,
							padding: '16px 20px',
							background: '#FFEA9E',
							borderRadius: 4,
							color: '#00101A',
							fontSize: 24,
							fontWeight: 700,
							lineHeight: '32px',
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							textDecoration: 'none',
							cursor: 'pointer',
							border: 'none',
						}}
						className="hover:opacity-90 active:opacity-80 focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
					>
						<Icon name="WidgetPen" size={24} alt="" />
						<span>{t('widget.writeKudos')}</span>
					</button>

					<button
						type="button"
						aria-label={t('widget.closeMenu')}
						onClick={() => setIsOpen(false)}
						style={{
							width: 56,
							height: 56,
							borderRadius: 100,
							background: '#D4271D',
							border: 'none',
							display: 'flex',
							alignItems: 'center',
							justifyContent: 'center',
							cursor: 'pointer',
						}}
						className="hover:bg-[#B8221A] active:bg-[#9E1D16] focus-visible:outline-2 focus-visible:outline-[#D4271D] focus-visible:outline-offset-2"
					>
						<Icon name="Close" size={24} alt="" className="brightness-0 invert" />
					</button>
				</div>
			) : (
				<button
					type="button"
					aria-label={t('widget.quickAccess')}
					aria-expanded={false}
					aria-haspopup="menu"
					onClick={() => setIsOpen(true)}
					style={{
						height: 56,
						borderRadius: 16,
						background: '#FFEA9E',
						padding: 16,
						display: 'flex',
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 8,
						border: 'none',
						cursor: 'pointer',
					}}
					className="hover:opacity-90 active:opacity-80 focus-visible:outline-2 focus-visible:outline-[#FFEA9E] focus-visible:outline-offset-2"
				>
					<Icon name="WidgetPen" size={24} alt="" />
					<span
						style={{
							fontSize: 14,
							fontWeight: 700,
							color: '#00101A',
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						}}
						aria-hidden="true"
					>
						/
					</span>
					<Icon name="WidgetSAA" size={24} alt="" />
				</button>
			)}
		</div>
	);
}
