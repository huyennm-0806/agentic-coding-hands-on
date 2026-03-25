'use client';

import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';

import { useI18n } from '@/libs/i18n';
import SectionHeader from '@/features/kudos/components/SectionHeader';
import { useSpotlight } from '@/features/kudos/hooks/useSpotlight';
import { SPOTLIGHT_SEARCH_DEBOUNCE_MS } from '@/features/kudos/constants';
import type { SpotlightActivityEvent } from '@/features/kudos/types/live-board';

const ForceGraph2D = dynamic(() => import('react-force-graph-2d'), { ssr: false });

const FONT = 'var(--font-montserrat, Montserrat, sans-serif)';
const GOLD = '#FFEA9E';

function formatTime(iso: string): string {
	const d = new Date(iso);
	const hh = String(d.getHours()).padStart(2, '0');
	const mm = String(d.getMinutes()).padStart(2, '0');
	return `${hh}:${mm}`;
}

export default function SpotlightBoard(): React.ReactElement {
	const { t } = useI18n();
	const { data, activityLog, isLoading, isConnected, error, refetch } = useSpotlight();

	const [isFullscreen, setIsFullscreen] = useState(false);
	const [searchQuery, setSearchQuery] = useState('');
	const [debouncedQuery, setDebouncedQuery] = useState('');
	const [containerSize, setContainerSize] = useState({ width: 800, height: 500 });

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const graphRef = useRef<any>(null);
	const containerRef = useRef<HTMLDivElement>(null);
	const activityLogRef = useRef<HTMLDivElement>(null);
	const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	// Resize observer for the graph container
	useEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const observer = new ResizeObserver((entries) => {
			for (const entry of entries) {
				const { width, height } = entry.contentRect;
				setContainerSize({ width: Math.floor(width), height: Math.floor(Math.max(height, 500)) });
			}
		});

		observer.observe(container);
		return () => observer.disconnect();
	}, [isFullscreen]);

	// Debounce search input
	useEffect(() => {
		if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
		debounceTimerRef.current = setTimeout(() => {
			setDebouncedQuery(searchQuery);
		}, SPOTLIGHT_SEARCH_DEBOUNCE_MS);
		return () => {
			if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
		};
	}, [searchQuery]);

	// Center on matched node when debounced query changes
	useEffect(() => {
		if (!debouncedQuery || !data || !graphRef.current) return;
		const lowerQuery = debouncedQuery.toLowerCase();
		const matchedNode = data.nodes.find((n) => n.name.toLowerCase().includes(lowerQuery));
		if (matchedNode) {
			// Graph nodes get x,y assigned by the force layout
			const graphInstance = graphRef.current;
			// Find the node in the graph's internal data
			const gData = graphInstance.graphData?.() ?? { nodes: [] };
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const gNode = gData.nodes.find((n: any) => n.id === matchedNode.id);
			if (gNode && gNode.x != null && gNode.y != null) {
				graphInstance.centerAt(gNode.x, gNode.y, 500);
				graphInstance.zoom(3, 500);
			}
		}
	}, [debouncedQuery, data]);

	// Auto-scroll activity log to top on new events
	useEffect(() => {
		if (activityLogRef.current) {
			activityLogRef.current.scrollTop = 0;
		}
	}, [activityLog.length]);

	const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchQuery(e.target.value);
	}, []);

	const toggleFullscreen = useCallback(() => {
		setIsFullscreen((prev) => !prev);
	}, []);

	// Build graph data
	const graphData = useMemo(() => {
		if (!data) return { nodes: [], links: [] };

		const highlightedIds = new Set<number>();
		if (debouncedQuery) {
			const lowerQuery = debouncedQuery.toLowerCase();
			for (const n of data.nodes) {
				if (n.name.toLowerCase().includes(lowerQuery)) {
					highlightedIds.add(n.id);
				}
			}
		}

		const nodeIds = new Set(data.nodes.map((n) => n.id));

		return {
			nodes: data.nodes.map((n) => ({
				id: n.id,
				name: n.name,
				val: n.kudos_count,
				_highlighted: highlightedIds.has(n.id),
			})),
			links: data.edges
				.filter((e) => nodeIds.has(e.from_id) && nodeIds.has(e.to_id))
				.map((e) => ({
					source: e.from_id,
					target: e.to_id,
				})),
		};
	}, [data, debouncedQuery]);

	// Custom node renderer
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const nodeCanvasObject = useCallback((node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
		const val = node.val ?? 1;
		const radius = Math.max(4, Math.sqrt(val) * 3);
		const x = node.x ?? 0;
		const y = node.y ?? 0;

		// Draw circle
		ctx.beginPath();
		ctx.arc(x, y, radius, 0, 2 * Math.PI, false);
		ctx.fillStyle = node._highlighted ? '#FFFFFF' : GOLD;
		ctx.fill();

		if (node._highlighted) {
			ctx.strokeStyle = GOLD;
			ctx.lineWidth = 2;
			ctx.stroke();
		}

		// Draw label
		const fontSize = Math.max(10, 12 / globalScale);
		ctx.font = `400 ${fontSize}px Montserrat, sans-serif`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'top';
		ctx.fillStyle = '#FFFFFF';
		ctx.fillText(node.name ?? '', x, y + radius + 2);
	}, []);

	const containerStyle: React.CSSProperties = isFullscreen
		? {
				position: 'fixed',
				inset: 0,
				zIndex: 100,
				minHeight: '100vh',
				backgroundColor: '#00101A',
				borderRadius: 0,
				overflow: 'hidden',
			}
		: {
				position: 'relative',
				minHeight: 500,
				backgroundColor: '#00101A',
				borderRadius: 16,
				border: '1px solid #2E3940',
				overflow: 'hidden',
			};

	return (
		<div>
			<SectionHeader
				caption={t('kudosLive.sectionCaption')}
				title={t('kudosLive.spotlight.title')}
			/>

			<div ref={containerRef} aria-label="Kudos Spotlight Graph" style={{ ...containerStyle, marginTop: 32 }}>
				{/* KV background image + dark overlay — z-index 0 so graph canvas renders above */}
				<div
					aria-hidden="true"
					style={{ position: 'absolute', inset: 0, zIndex: 0, overflow: 'hidden' }}
				>
					<Image
						src="/assets/homepage/images/kudos-bg.jpg"
						alt=""
						fill
						style={{ objectFit: 'cover', objectPosition: 'center', opacity: 0.35 }}
					/>
					<div
						style={{
							position: 'absolute',
							inset: 0,
							background: 'rgba(0,16,26,0.75)',
						}}
					/>
				</div>
				{/* Total Kudos Label */}
				<div
					style={{
						position: 'absolute',
						top: 24,
						left: '50%',
						transform: 'translateX(-50%)',
						zIndex: 10,
						fontFamily: FONT,
						fontWeight: 800,
						fontSize: 48,
						color: '#FFFFFF',
						textTransform: 'uppercase',
						whiteSpace: 'nowrap',
						pointerEvents: 'none',
					}}
				>
					{data ? `${data.total_kudos} KUDOS` : ''}
				</div>

				{/* Search Input */}
				<div
					style={{
						position: 'absolute',
						top: 16,
						left: 16,
						zIndex: 10,
					}}
				>
					<div style={{ position: 'relative' }}>
						<span
							style={{
								position: 'absolute',
								left: 12,
								top: '50%',
								transform: 'translateY(-50%)',
								fontSize: 14,
								pointerEvents: 'none',
							}}
							aria-hidden="true"
						>
							&#x1F50D;
						</span>
						<input
							type="text"
							value={searchQuery}
							onChange={handleSearchChange}
							placeholder={t('kudosLive.spotlight.search')}
							style={{
								backgroundColor: 'rgba(255,255,255,0.1)',
								borderRadius: 999,
								padding: '8px 16px 8px 36px',
								fontFamily: FONT,
								fontWeight: 400,
								fontSize: 14,
								color: '#FFFFFF',
								border: 'none',
								outline: 'none',
								minWidth: 200,
							}}
						/>
					</div>
				</div>

				{/* Expand/Collapse Button */}
				<button
					onClick={toggleFullscreen}
					aria-label={isFullscreen ? t('kudosLive.spotlight.collapse') : t('kudosLive.spotlight.expand')}
					style={{
						position: 'absolute',
						top: 16,
						right: 16,
						zIndex: 10,
						width: 40,
						height: 40,
						backgroundColor: 'rgba(255,255,255,0.1)',
						borderRadius: 8,
						border: 'none',
						cursor: 'pointer',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						color: '#FFFFFF',
						fontSize: 18,
					}}
				>
					{isFullscreen ? '\u2716' : '\u26F6'}
				</button>

				{/* Force Graph */}
				{!isLoading && data && (
					<ForceGraph2D
						ref={graphRef}
						graphData={graphData}
						nodeLabel="name"
						nodeVal="val"
						linkSource="source"
						linkTarget="target"
						nodeCanvasObject={nodeCanvasObject}
						linkColor={() => 'rgba(255,234,158,0.2)'}
						backgroundColor="transparent"
						width={containerSize.width}
						height={containerSize.height}
					/>
				)}

				{isLoading && (
					<div
						className="animate-pulse"
						style={{
							width: '100%',
							height: 500,
							background: '#1A2530',
							borderRadius: 8,
						}}
					/>
				)}

				{error && !isLoading && (
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							minHeight: 500,
							gap: 12,
							color: 'rgba(255,255,255,0.5)',
							fontFamily: FONT,
							fontSize: 14,
						}}
					>
						<span>{error}</span>
						<button
							type="button"
							onClick={refetch}
							style={{
								background: '#FFEA9E',
								color: '#00101A',
								fontFamily: FONT,
								fontWeight: 700,
								fontSize: 14,
								padding: '8px 16px',
								borderRadius: 4,
								border: 'none',
								cursor: 'pointer',
							}}
						>
							{t('error.retry')}
						</button>
					</div>
				)}

				{/* Activity Log */}
				{activityLog.length > 0 && (
					<div
						ref={activityLogRef}
						style={{
							position: 'absolute',
							bottom: 16,
							left: 16,
							zIndex: 10,
							maxHeight: 150,
							overflowY: 'auto',
							backgroundColor: 'rgba(0,0,0,0.5)',
							borderRadius: 8,
							padding: 12,
							maxWidth: 360,
						}}
					>
						{activityLog.map((event: SpotlightActivityEvent, idx: number) => (
							<div
								key={`${event.timestamp}-${idx}`}
								style={{
									fontFamily: FONT,
									fontWeight: 400,
									fontSize: 12,
									color: 'rgba(255,255,255,0.6)',
									lineHeight: '18px',
								}}
							>
								{formatTime(event.timestamp)} {event.message || `Sender #${event.sender_id}`}{' '}
								{t('kudosLive.spotlight.activityPrefix')}
							</div>
						))}
						{!isConnected && (
							<div
								style={{
									fontFamily: FONT,
									fontWeight: 400,
									fontSize: 12,
									fontStyle: 'italic',
									color: 'rgba(255,255,255,0.5)',
									lineHeight: '18px',
									marginTop: 4,
								}}
							>
								{t('kudosLive.spotlight.reconnecting')}
							</div>
						)}
					</div>
				)}
				{/* Reconnecting banner when no activity log yet */}
				{activityLog.length === 0 && !isConnected && !isLoading && (
					<div
						style={{
							position: 'absolute',
							bottom: 16,
							left: 16,
							zIndex: 10,
							backgroundColor: 'rgba(0,0,0,0.5)',
							borderRadius: 8,
							padding: 12,
							maxWidth: 360,
						}}
					>
						<div
							style={{
								fontFamily: FONT,
								fontWeight: 400,
								fontSize: 12,
								fontStyle: 'italic',
								color: 'rgba(255,255,255,0.5)',
								lineHeight: '18px',
							}}
						>
							{t('kudosLive.spotlight.reconnecting')}
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
