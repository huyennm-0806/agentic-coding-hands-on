'use client';

import { useCallback, useEffect, useRef } from 'react';

type WriteKudoModalProps = {
	children: React.ReactNode;
	onClose: () => void;
};

/** Modal shell: overlay, backdrop-close, Escape-close, scroll-lock, focus-trap. */
export default function WriteKudoModal({ children, onClose }: WriteKudoModalProps): React.ReactElement {
	const modalRef = useRef<HTMLDivElement>(null);

	const handleClose = useCallback(() => {
		onClose();
	}, [onClose]);

	/* Escape key close */
	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent): void => {
			if (e.key === 'Escape') handleClose();
		};
		document.addEventListener('keydown', onKeyDown);
		return () => document.removeEventListener('keydown', onKeyDown);
	}, [handleClose]);

	/* Body scroll lock */
	useEffect(() => {
		document.body.style.overflow = 'hidden';
		return () => {
			document.body.style.overflow = '';
		};
	}, []);

	/* Focus trap */
	useEffect(() => {
		const modal = modalRef.current;
		if (!modal) return;

		const focusable = modal.querySelectorAll<HTMLElement>(
			'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
		);
		const first = focusable[0];
		const last = focusable[focusable.length - 1];

		first?.focus();

		const trapFocus = (e: KeyboardEvent): void => {
			if (e.key !== 'Tab') return;
			if (e.shiftKey) {
				if (document.activeElement === first) {
					e.preventDefault();
					last?.focus();
				}
			} else if (document.activeElement === last) {
				e.preventDefault();
				first?.focus();
			}
		};

		modal.addEventListener('keydown', trapFocus);
		return () => modal.removeEventListener('keydown', trapFocus);
	}, []);

	/* Backdrop click */
	const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>): void => {
		if (e.target === e.currentTarget) handleClose();
	};

	return (
		<div
			ref={modalRef}
			role="dialog"
			aria-modal="true"
			aria-labelledby="write-kudo-title"
			onClick={handleBackdropClick}
			style={{
				position: 'fixed',
				inset: 0,
				zIndex: 60,
				background: 'var(--color-overlay)',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			{children}
		</div>
	);
}
