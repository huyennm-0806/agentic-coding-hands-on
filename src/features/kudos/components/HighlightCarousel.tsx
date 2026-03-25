'use client';

import React, { useState } from 'react';

import type { KudoDisplay } from '@/features/kudos/types/live-board';
import KudoCard from '@/features/kudos/components/KudoCard';

const CARD_WIDTH = 336;
const GAP = 24;

type HighlightCarouselProps = {
	kudos: KudoDisplay[];
	currentPage: number;
	totalPages: number;
	onPrevPage: () => void;
	onNextPage: () => void;
	onHeart?: (id: number) => void;
	onCopyLink?: (id: number) => void;
};

/**
 * Center-focus carousel:
 * - 1 fully visible card in the center
 * - Left/right cards show only their inner half with a gradient fade on the outer edge
 * - Each prev/next moves by 1 card
 */
export default function HighlightCarousel({
	kudos,
	currentPage,
	totalPages,
	onPrevPage,
	onNextPage,
	onHeart,
	onCopyLink,
}: HighlightCarouselProps): React.ReactElement {
	const [activeIndex, setActiveIndex] = useState(0);

	if (kudos.length === 0) return <></>;

	const total = kudos.length;
	const canGoPrev = activeIndex > 0 || currentPage > 1;
	const canGoNext = activeIndex < total - 1 || currentPage < totalPages;

	const handlePrev = (): void => {
		if (activeIndex > 0) {
			setActiveIndex(activeIndex - 1);
		} else if (currentPage > 1) {
			onPrevPage();
			setActiveIndex(0);
		}
	};

	const handleNext = (): void => {
		if (activeIndex < total - 1) {
			setActiveIndex(activeIndex + 1);
		} else if (currentPage < totalPages) {
			onNextPage();
			setActiveIndex(0);
		}
	};

	const globalIndex = (currentPage - 1) * total + activeIndex + 1;
	const globalTotal = totalPages * total;

	// Track width = all cards + gaps. We translate to keep activeIndex centered.
	// offset = activeIndex * (CARD_WIDTH + GAP), but we want the active card centered.
	const translateX = -(activeIndex * (CARD_WIDTH + GAP));

	return (
		<div style={{ position: 'relative' }} role="region" aria-roledescription="carousel" aria-label="Highlight Kudos">
			{/* Viewport — clips side cards to show only half */}
			<div
				style={{
					overflow: 'hidden',
					width: '100%',
					minHeight: 420,
					position: 'relative',
				}}
			>
				{/* Left fade gradient */}
				<div
					aria-hidden="true"
					style={{
						position: 'absolute',
						left: 0,
						top: 0,
						bottom: 0,
						width: CARD_WIDTH / 2 + GAP,
						background: 'linear-gradient(to right, #00101A 0%, transparent 100%)',
						zIndex: 2,
						pointerEvents: 'none',
					}}
				/>
				{/* Right fade gradient */}
				<div
					aria-hidden="true"
					style={{
						position: 'absolute',
						right: 0,
						top: 0,
						bottom: 0,
						width: CARD_WIDTH / 2 + GAP,
						background: 'linear-gradient(to left, #00101A 0%, transparent 100%)',
						zIndex: 2,
						pointerEvents: 'none',
					}}
				/>

				{/* Track — horizontally sliding strip of all cards */}
				<div
					style={{
						display: 'flex',
						gap: GAP,
						transition: 'transform 0.4s ease',
						transform: `translateX(calc(50% - ${CARD_WIDTH / 2}px + ${translateX}px))`,
					}}
				>
					{kudos.map((kudo, i) => (
						<div
							key={kudo.id}
							style={{
								flex: `0 0 ${CARD_WIDTH}px`,
								transition: 'opacity 0.3s',
								opacity: i === activeIndex ? 1 : 0.6,
							}}
						>
							<KudoCard
								kudo={kudo}
								variant="highlight"
								onHeart={i === activeIndex ? onHeart : undefined}
								onCopyLink={i === activeIndex ? onCopyLink : undefined}
							/>
						</div>
					))}
				</div>
			</div>

			{/* Prev arrow */}
			<button
				type="button"
				onClick={handlePrev}
				disabled={!canGoPrev}
				aria-label="Previous slide"
				style={{
					position: 'absolute',
					left: 8,
					top: '50%',
					transform: 'translateY(-50%)',
					width: 40,
					height: 40,
					borderRadius: '50%',
					background: 'rgba(255,255,255,0.1)',
					border: 'none',
					cursor: canGoPrev ? 'pointer' : 'default',
					opacity: canGoPrev ? 1 : 0.3,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					zIndex: 3,
				}}
				className="hover:bg-white/15 transition-colors"
			>
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</button>

			{/* Next arrow */}
			<button
				type="button"
				onClick={handleNext}
				disabled={!canGoNext}
				aria-label="Next slide"
				style={{
					position: 'absolute',
					right: 8,
					top: '50%',
					transform: 'translateY(-50%)',
					width: 40,
					height: 40,
					borderRadius: '50%',
					background: 'rgba(255,255,255,0.1)',
					border: 'none',
					cursor: canGoNext ? 'pointer' : 'default',
					opacity: canGoNext ? 1 : 0.3,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					zIndex: 3,
				}}
				className="hover:bg-white/15 transition-colors"
			>
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
					<path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</button>

			{/* Pagination */}
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 16,
					marginTop: 24,
				}}
			>
				<button
					type="button"
					onClick={handlePrev}
					disabled={!canGoPrev}
					aria-label="Previous"
					style={{
						background: 'none',
						border: 'none',
						cursor: canGoPrev ? 'pointer' : 'default',
						opacity: canGoPrev ? 1 : 0.3,
						padding: 4,
					}}
				>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</button>

				<span>
					<span
						style={{
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							fontSize: 24,
							fontWeight: 700,
							color: '#FFEA9E',
						}}
					>
						{globalIndex}
					</span>
					<span
						style={{
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							fontSize: 16,
							fontWeight: 400,
							color: '#FFFFFF',
						}}
					>
						/{globalTotal}
					</span>
				</span>

				<button
					type="button"
					onClick={handleNext}
					disabled={!canGoNext}
					aria-label="Next"
					style={{
						background: 'none',
						border: 'none',
						cursor: canGoNext ? 'pointer' : 'default',
						opacity: canGoNext ? 1 : 0.3,
						padding: 4,
					}}
				>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</button>
			</div>
		</div>
	);
}
