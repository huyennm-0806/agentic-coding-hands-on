import type { HashtagItem } from '../types';

/** Hero badge tier levels */
export type HeroBadgeLevel = 'New Hero' | 'Rising Hero' | 'Super Hero' | 'Legend Hero';

/** User info displayed on kudo cards */
export type KudoUserInfo = {
	id: number;
	name: string;
	avatar_url: string | null;
	department_name: string;
	hero_level: HeroBadgeLevel | null;
};

/** Single kudo for display in feed and highlight */
export type KudoDisplay = {
	id: number;
	sender: KudoUserInfo;
	receiver: KudoUserInfo;
	posted_at: string;
	award_title: string;
	message: string;
	images: string[];
	hashtags: HashtagItem[];
	heart_count: number;
	is_hearted_by_me: boolean;
	post_url: string;
};

/** Current user stats for sidebar */
export type UserStats = {
	kudos_received: number;
	kudos_sent: number;
	hearts_received: number;
	hearts_multiplier: number | null;
	is_multiplier_active: boolean;
	secret_boxes_opened: number;
	secret_boxes_unopened: number;
	collected_icons: string[];
	total_icon_types: number;
};

/** Spotlight graph data (initial load) */
export type SpotlightNode = {
	id: number;
	name: string;
	kudos_count: number;
};

export type SpotlightEdge = {
	from_id: number;
	to_id: number;
};

export type SpotlightData = {
	total_kudos: number;
	nodes: SpotlightNode[];
	edges: SpotlightEdge[];
};

/** Spotlight real-time activity event (via Supabase Realtime) */
export type SpotlightActivityEvent = {
	timestamp: string;
	message: string;
	sender_id: number;
	receiver_id: number;
};

/** Department for filter dropdown */
export type DepartmentItem = {
	id: number;
	name: string;
	slug: string;
};

/** Paginated API response wrapper */
export type PaginatedResponse<T> = {
	data: T[];
	page: number;
	total_pages: number;
	total_count: number;
};

/** Secret box modal view state */
export type SecretBoxView = 'unopened' | 'opened';

/** Secret box open result */
export type SecretBoxResult = {
	icon_name: string;
	icon_url: string;
	is_new: boolean;
	collected_count: number;
	total_types: number;
};

/** Top sunner gift recipient */
export type SunnerGiftRecipient = {
	name: string;
	avatar_url: string | null;
	prize_description: string;
};
