'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { toast } from 'sonner';

import { useI18n } from '@/libs/i18n';
import type { SecretBoxResult, SecretBoxView } from '@/features/kudos/types/live-board';

type SecretBoxModalProps = {
	unopenedCount: number;
	onClose: () => void;
	onSuccess: (result: SecretBoxResult) => void;
};

const SPARKLE_ANIMATION = `
@keyframes secretBoxSparkle {
  0%, 100% { opacity: 0.6; transform: scale(0.98); }
  50%       { opacity: 1;   transform: scale(1.0);  }
}
@keyframes sbSpin {
  to { transform: rotate(360deg); }
}
@media (prefers-reduced-motion: reduce) {
  .sb-sparkle { animation: none !important; }
}
@media (max-width: 767px) {
  .sb-modal { max-width: 95vw !important; }
  .sb-title { font-size: 18px !important; line-height: 24px !important; }
}
`;

export default function SecretBoxModal({
	unopenedCount,
	onClose,
	onSuccess,
}: SecretBoxModalProps): React.ReactElement {
	const { t } = useI18n();
	const modalRef = useRef<HTMLDivElement>(null);
	const [view, setView] = useState<SecretBoxView>('unopened');
	const [isOpening, setIsOpening] = useState(false);
	const [result, setResult] = useState<SecretBoxResult | null>(null);

	/* Escape key */
	useEffect(() => {
		const handler = (e: KeyboardEvent): void => { if (e.key === 'Escape') onClose(); };
		document.addEventListener('keydown', handler);
		return () => document.removeEventListener('keydown', handler);
	}, [onClose]);

	/* Scroll lock */
	useEffect(() => {
		document.body.style.overflow = 'hidden';
		return () => { document.body.style.overflow = ''; };
	}, []);

	/* Focus trap */
	useEffect(() => {
		const modal = modalRef.current;
		if (!modal) return;
		const focusable = modal.querySelectorAll<HTMLElement>(
			'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
		);
		focusable[0]?.focus();
		const trap = (e: KeyboardEvent): void => {
			if (e.key !== 'Tab') return;
			const first = focusable[0];
			const last = focusable[focusable.length - 1];
			if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
			else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
		};
		modal.addEventListener('keydown', trap);
		return () => modal.removeEventListener('keydown', trap);
	}, [view]);

	const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>): void => {
		if (e.target === e.currentTarget) onClose();
	};

	const handleOpen = useCallback(async (): Promise<void> => {
		if (isOpening || unopenedCount === 0) return;
		setIsOpening(true);
		try {
			const res = await fetch('/api/kudos/secret-box/open', { method: 'POST' });
			if (!res.ok) throw new Error('open failed');
			const data = await res.json() as SecretBoxResult;
			setResult(data);
			setView('opened');
			onSuccess(data);
		} catch {
			toast.error(t('secretBox.modal.errorOpen'));
		} finally {
			setIsOpening(false);
		}
	}, [isOpening, unopenedCount, t, onSuccess]);

	const isBoxDisabled = unopenedCount === 0 || isOpening;
	const paddedCount = String(unopenedCount).padStart(2, '0');

	return createPortal(
		<div
			onClick={handleBackdropClick}
			style={{
				position: 'fixed',
				inset: 0,
				zIndex: 110,
				background: 'rgba(0, 0, 0, 0.7)',
				display: 'flex',
				alignItems: 'flex-start',
				justifyContent: 'center',
				overflowY: 'auto',
				padding: '20px 12px',
			}}
		>
			<style dangerouslySetInnerHTML={{ __html: SPARKLE_ANIMATION }} />

			<div
				ref={modalRef}
				role="dialog"
				aria-modal="true"
				aria-labelledby="secret-box-title"
				className="sb-modal"
				style={{
					width: '100%',
					maxWidth: 651,
					background: '#00101A',
					borderRadius: 13,
					padding: '24px 13px',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					gap: 22,
					flexShrink: 0,
				}}
			>
				{view === 'unopened' ? (
					<UnopenedContent
						t={t}
						isBoxDisabled={isBoxDisabled}
						isOpening={isOpening}
						unopenedCount={unopenedCount}
						paddedCount={paddedCount}
						onClose={onClose}
						onOpen={handleOpen}
					/>
				) : (
					<OpenedPlaceholder result={result} t={t} onClose={onClose} />
				)}
			</div>
		</div>,
		document.body,
	);
}

// ─── Sub-components ───────────────────────────────────────────────────────────

type TFn = (key: string) => string;

type UnopenedContentProps = {
	t: TFn;
	isBoxDisabled: boolean;
	isOpening: boolean;
	unopenedCount: number;
	paddedCount: string;
	onClose: () => void;
	onOpen: () => void;
};

function UnopenedContent({
	t, isBoxDisabled, isOpening, unopenedCount, paddedCount, onClose, onOpen,
}: UnopenedContentProps): React.ReactElement {
	return (
		<>
			{/* A - Header */}
			<div style={{ width: '100%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 31 }}>
				<h2
					id="secret-box-title"
					className="sb-title"
					style={{
						fontFamily: 'Montserrat, sans-serif',
						fontSize: 25,
						fontWeight: 700,
						lineHeight: '32px',
						color: '#FFEA9E',
						textAlign: 'center',
						textTransform: 'uppercase',
						margin: 0,
						padding: '0 44px',
					}}
				>
					{t('secretBox.modal.title')}
				</h2>
				<button
					onClick={onClose}
					aria-label={t('secretBox.modal.close')}
					style={{
						position: 'absolute',
						right: 0,
						top: '50%',
						transform: 'translateY(-50%)',
						background: 'transparent',
						border: 'none',
						cursor: 'pointer',
						padding: '12px',
						minWidth: 44,
						minHeight: 44,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						color: '#fff',
					}}
				>
					<svg width="19" height="19" viewBox="0 0 19 19" fill="none" aria-hidden="true">
						<line x1="1" y1="1" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
						<line x1="18" y1="1" x2="1" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
					</svg>
				</button>
			</div>

			{/* Divider top */}
			<div style={{ width: '100%', height: 1, background: '#2E3940', flexShrink: 0 }} />

			{/* B - Instruction (hidden when count=0) */}
			{unopenedCount > 0 && (
				<p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 13, fontWeight: 700, lineHeight: '19px', letterSpacing: '0.4px', color: '#FFFFFF', margin: 0, textAlign: 'center' }}>
					{t('secretBox.modal.instruction')}
				</p>
			)}

			{/* C - Box image button */}
			<button
				onClick={onOpen}
				disabled={isBoxDisabled}
				aria-label={t('secretBox.modal.openBox')}
				aria-disabled={isBoxDisabled}
				style={{
					display: 'block',
					position: 'relative',
					width: '100%',
					maxWidth: 557,
					background: 'transparent',
					border: 'none',
					padding: 0,
					cursor: isBoxDisabled ? 'default' : 'pointer',
					opacity: unopenedCount === 0 ? 0.5 : isOpening ? 0.7 : 1,
					transition: 'opacity 0.2s ease',
					overflow: 'hidden',
				}}
			>
				{/* C.1 - Gift box (explicit dimensions → scales responsively via CSS) */}
				<Image
					src="/assets/kudos/secret-box-unopened.jpg"
					alt={t('secretBox.modal.openBox')}
					width={557}
					height={557}
					style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
					priority
				/>

				{/* C.2 - Sparkle overlay */}
				{!isBoxDisabled && (
					<Image
						src="/assets/kudos/secret-box-sparkle.png"
						alt=""
						width={547}
						height={547}
						className="sb-sparkle"
						style={{
							position: 'absolute',
							inset: 0,
							width: '100%',
							height: '100%',
							objectFit: 'contain',
							animation: 'secretBoxSparkle 1500ms ease-in-out infinite',
						}}
						aria-hidden
					/>
				)}

				{/* Loading spinner */}
				{isOpening && (
					<div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-hidden>
						<div style={{ width: 48, height: 48, borderRadius: '50%', border: '4px solid rgba(255,234,158,0.3)', borderTopColor: '#FFEA9E', animation: 'sbSpin 0.8s linear infinite' }} />
					</div>
				)}
			</button>

			{/* Divider bottom */}
			<div style={{ width: '100%', height: 1, background: '#2E3940', flexShrink: 0 }} />

			{/* D - Count row */}
			<div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
				<span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 29, fontWeight: 700, lineHeight: '35px', color: '#FFEA9E' }}>
					{paddedCount}
				</span>
				<span style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 13, fontWeight: 700, lineHeight: '19px', letterSpacing: '0.4px', color: '#FFFFFF' }}>
					{t('secretBox.modal.countLabel')}
				</span>
			</div>
		</>
	);
}

type OpenedPlaceholderProps = {
	result: SecretBoxResult | null;
	t: TFn;
	onClose: () => void;
};

/** Placeholder for the "opened" view — full UI implemented in "Open secret box - đã mở" spec. */
function OpenedPlaceholder({ result, t, onClose }: OpenedPlaceholderProps): React.ReactElement {
	return (
		<>
			<div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
				<button
					onClick={onClose}
					aria-label={t('secretBox.modal.close')}
					style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 12, minWidth: 44, minHeight: 44, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
				>
					<svg width="19" height="19" viewBox="0 0 19 19" fill="none" aria-hidden="true">
						<line x1="1" y1="1" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
						<line x1="18" y1="1" x2="1" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
					</svg>
				</button>
			</div>
			<p id="secret-box-title" style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 20, fontWeight: 700, color: '#FFEA9E', textAlign: 'center', margin: 0 }}>
				{result?.icon_name ?? ''}
			</p>
		</>
	);
}
