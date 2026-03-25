/** Domain types for the Homepage SAA feature */

export type Lang = 'vi' | 'en';

export type AwardCategory = {
	id: string;
	slug: string;
	name: string;
	description: string;
	imageUrl: string;
	order: number;
	count: number;
	countUnit: string;
	prizeValue: string;
	prizeValueSuffix?: string;
	prizeValueTeam?: string;
	prizeValueTeamSuffix?: string;
};

export type EventConfig = {
	targetDatetime: string;
	eventDate: string;
	eventTime: string;
	eventVenue: string;
	livestreamNote: string;
};

export type KudosPromo = {
	caption: string;
	title: string;
	description: string;
	backgroundImageUrl: string;
	ctaLink: string;
};

export type RootFurtherContent = {
	paragraphs: string[];
	quote: string;
	/** Index after which the quote is inserted (default: 0 = after first paragraph) */
	quoteAfterIndex?: number;
};

export type HomepageData = {
	awardCategories: AwardCategory[];
	eventConfig: EventConfig;
	kudosPromo: KudosPromo;
	rootFurtherContent: RootFurtherContent;
};
