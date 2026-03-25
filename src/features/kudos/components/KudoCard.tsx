'use client';

import { useI18n } from '@/libs/i18n';
import Link from 'next/link';
import { toast } from 'sonner';

import type { HeroBadgeLevel, KudoDisplay, KudoUserInfo } from '../types/live-board';

type KudoCardProps = {
	kudo: KudoDisplay;
	variant: 'highlight' | 'feed';
	onHeart?: (id: number) => void;
	onCopyLink?: (id: number) => void;
	currentUserId?: number;
};

const HERO_BADGE_COLORS: Record<HeroBadgeLevel, string> = {
	'New Hero': '#4CAF50',
	'Rising Hero': '#FF9800',
	'Super Hero': '#E91E63',
	'Legend Hero': '#9C27B0',
};

function getInitials(name: string): string {
	return name
		.split(' ')
		.map((w) => w[0])
		.join('')
		.toUpperCase()
		.slice(0, 2);
}

function UserBadge({ user }: { user: KudoUserInfo }): React.ReactElement | null {
	if (!user.hero_level) return null;
	const bg = HERO_BADGE_COLORS[user.hero_level];
	return (
		<span
			style={{
				display: 'inline-flex',
				alignItems: 'center',
				gap: 2,
				padding: '2px 8px',
				borderRadius: 999,
				backgroundColor: bg,
				fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
				fontSize: 10,
				fontWeight: 700,
				color: '#FFFFFF',
				whiteSpace: 'nowrap',
			}}
		>
			<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
				<path
					d="M5 0.5L6.1 3.5H9.3L6.8 5.3L7.6 8.5L5 6.5L2.4 8.5L3.2 5.3L0.7 3.5H3.9L5 0.5Z"
					fill="#FFFFFF"
				/>
			</svg>
			{user.hero_level}
		</span>
	);
}

function UserInfo({
	user,
}: {
	user: KudoUserInfo;
}): React.ReactElement {
	const nameColor = '#00101A';
	const deptColor = 'rgba(0,16,26,0.6)';
	return (
		<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1, minWidth: 0 }}>
			{user.avatar_url ? (
				<img
					src={user.avatar_url}
					alt={user.name}
					style={{
						width: 48,
						height: 48,
						borderRadius: '50%',
						objectFit: 'cover',
						flexShrink: 0,
					}}
				/>
			) : (
				<div
					style={{
						width: 48,
						height: 48,
						borderRadius: '50%',
						backgroundColor: '#00101A',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontSize: 16,
						fontWeight: 700,
						color: '#FFFFFF',
						flexShrink: 0,
					}}
				>
					{getInitials(user.name)}
				</div>
			)}
			<span
				style={{
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontWeight: 700,
					fontSize: 14,
					color: nameColor,
					textAlign: 'center',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
					maxWidth: '100%',
				}}
			>
				{user.name}
			</span>
			<UserBadge user={user} />
			<span
				style={{
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontSize: 12,
					color: deptColor,
					textAlign: 'center',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
					maxWidth: '100%',
				}}
			>
				{user.department_name}
			</span>
		</div>
	);
}

/** Heart SVG icon — outlined or filled. */
function HeartIcon({ filled }: { filled: boolean }): React.ReactElement {
	return (
		<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
			{filled ? (
				<path
					d="M10 17.5s-7-4.5-7-9.5C3 5.5 4.5 3.5 6.5 3.5c1.3 0 2.5.7 3.5 2 1-1.3 2.2-2 3.5-2C15.5 3.5 17 5.5 17 8c0 5-7 9.5-7 9.5z"
					fill="#D4271D"
				/>
			) : (
				<path
					d="M10 17.5s-7-4.5-7-9.5C3 5.5 4.5 3.5 6.5 3.5c1.3 0 2.5.7 3.5 2 1-1.3 2.2-2 3.5-2C15.5 3.5 17 5.5 17 8c0 5-7 9.5-7 9.5z"
					stroke="currentColor"
					strokeWidth="1.5"
					fill="none"
				/>
			)}
		</svg>
	);
}

/** Link SVG icon. */
function LinkIcon(): React.ReactElement {
	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
			<path
				d="M6.667 8.667a3.333 3.333 0 005.026.36l2-2a3.334 3.334 0 00-4.713-4.714L8.32 2.973"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M9.333 7.333a3.333 3.333 0 00-5.026-.36l-2 2a3.334 3.334 0 004.713 4.714l.66-.66"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

/** Arrow-up-right SVG icon for "view detail" link. */
function ArrowUpRightIcon(): React.ReactElement {
	return (
		<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
			<path
				d="M4 10L10 4M10 4H5M10 4v5"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

/** Pencil/edit SVG icon. */
function PencilIcon(): React.ReactElement {
	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
			<path
				d="M11.333 2a1.886 1.886 0 012.667 2.667L5.333 13.333 2 14l.667-3.333L11.333 2z"
				stroke="currentColor"
				strokeWidth="1.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

const heartFormatter = new Intl.NumberFormat('vi-VN');

function formatPostedAt(isoString: string): string {
	if (!isoString) return '';
	try {
		const d = new Date(isoString);
		const hh = String(d.getHours()).padStart(2, '0');
		const mm = String(d.getMinutes()).padStart(2, '0');
		const dd = String(d.getDate()).padStart(2, '0');
		const mo = String(d.getMonth() + 1).padStart(2, '0');
		const yyyy = d.getFullYear();
		return `${hh}:${mm} - ${dd}/${mo}/${yyyy}`;
	} catch {
		return isoString;
	}
}

/** Kudo card for both highlight (cream) and feed (dark) variants. */
export default function KudoCard({ kudo, variant, onHeart, onCopyLink, currentUserId }: KudoCardProps): React.ReactElement {
	const { t } = useI18n();
	const isHighlight = variant === 'highlight';

	const cardStyle: React.CSSProperties = {
		display: 'flex',
		flexDirection: 'column',
		gap: 12,
		borderRadius: 16,
		padding: 24,
		fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
		backgroundColor: '#FFF8E1',
		color: '#00101A',
	};

	const textColor = '#00101A';
	const secondaryColor = 'rgba(0,16,26,0.6)';

	return (
		<div style={cardStyle}>
			{/* Sender / Receiver row */}
			<div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
				<UserInfo user={kudo.sender} />
				<span
					style={{ color: secondaryColor, fontSize: 16, flexShrink: 0 }}
					aria-hidden="true"
				>
					&#9654;
				</span>
				<UserInfo user={kudo.receiver} />
			</div>

			{/* Timestamp */}
			<span
				style={{
					fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
					fontWeight: 400,
					fontSize: 12,
					lineHeight: '16px',
					letterSpacing: '0.4px',
					color: secondaryColor,
				}}
			>
				{formatPostedAt(kudo.posted_at)}
			</span>

			{/* Award title */}
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 8,
				}}
			>
				<span
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontWeight: 700,
						fontSize: 16,
						lineHeight: '24px',
						letterSpacing: '0.15px',
						color: textColor,
						textTransform: 'uppercase',
						textAlign: 'center',
					}}
				>
					{kudo.award_title}
				</span>
				{currentUserId != null && currentUserId === kudo.sender.id && (
					<button
						type="button"
						onClick={() => {
							window.location.href = `/kudos/${kudo.id}/edit`;
						}}
						aria-label="Edit kudo"
						style={{
							background: 'none',
							border: 'none',
							cursor: 'pointer',
							padding: 0,
							color: 'rgba(0,16,26,0.4)',
							display: 'inline-flex',
							alignItems: 'center',
							flexShrink: 0,
						}}
					>
						<PencilIcon />
					</button>
				)}
			</div>

			{/* Message body */}
			<div
				style={{
					backgroundColor: 'rgba(255,234,158,0.15)',
					padding: 16,
					borderRadius: 8,
				}}
			>
				<div
					className="kudo-message-body"
					style={{
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontWeight: 400,
						fontSize: 14,
						lineHeight: '22px',
						letterSpacing: '0.25px',
						color: textColor,
						display: '-webkit-box',
						WebkitLineClamp: 3,
						WebkitBoxOrient: 'vertical',
						overflow: 'hidden',
					}}
					// Content is already server-side sanitized by DOMPurify
					dangerouslySetInnerHTML={{ __html: kudo.message }}
				/>
			</div>

			{/* Images grid */}
			{kudo.images.length > 0 && (
				<div style={{ display: 'flex', gap: 8 }}>
					{kudo.images.slice(0, 5).map((src, i) => (
						<img
							key={i}
							src={src}
							alt=""
							style={{
								width: 64,
								height: 64,
								borderRadius: 8,
								objectFit: 'cover',
							}}
						/>
					))}
				</div>
			)}

			{/* Hashtags */}
			{kudo.hashtags.length > 0 && (
				<div
					style={{
						display: 'flex',
						flexWrap: 'wrap',
						gap: '4px 8px',
					}}
				>
					{kudo.hashtags.map((tag) => (
						<span
							key={tag.id}
							style={{
								fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
								fontWeight: 700,
								fontSize: 12,
								lineHeight: '16px',
								letterSpacing: '0.5px',
								color: '#D4271D',
							}}
						>
							{tag.name}
						</span>
					))}
				</div>
			)}

			{/* Divider */}
			<div style={{ width: '100%', height: 1, backgroundColor: 'rgba(0,16,26,0.15)' }} />

			{/* Footer */}
			<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
				<button
					type="button"
					onClick={() => onHeart?.(kudo.id)}
					aria-pressed={kudo.is_hearted_by_me}
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 4,
						background: 'none',
						border: 'none',
						cursor: 'pointer',
						padding: 0,
						color: kudo.is_hearted_by_me ? '#D4271D' : textColor,
						fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
						fontSize: 14,
						fontWeight: 700,
					}}
				>
					<HeartIcon filled={kudo.is_hearted_by_me} />
					{heartFormatter.format(kudo.heart_count)}
				</button>

				<div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
					<button
						type="button"
						onClick={() => {
							const url = kudo.post_url || `${window.location.origin}/kudos/${kudo.id}`;
							navigator.clipboard.writeText(url).then(() => {
								toast(t('kudosLive.card.copiedToast'));
							});
							onCopyLink?.(kudo.id);
						}}
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: 4,
							background: 'none',
							border: 'none',
							cursor: 'pointer',
							padding: 0,
							color: secondaryColor,
							fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
							fontSize: 14,
						}}
					>
						<LinkIcon />
						{t('kudosLive.card.copyLink')}
					</button>

					{isHighlight && (
						<Link
							href={`/kudos/${kudo.id}`}
							style={{
								display: 'flex',
								alignItems: 'center',
								gap: 4,
								color: textColor,
								fontFamily: 'var(--font-montserrat, Montserrat, sans-serif)',
								fontSize: 14,
								fontWeight: 700,
								textDecoration: 'none',
							}}
						>
							{t('kudosLive.card.viewDetail')}
							<ArrowUpRightIcon />
						</Link>
					)}
				</div>
			</div>
		</div>
	);
}
