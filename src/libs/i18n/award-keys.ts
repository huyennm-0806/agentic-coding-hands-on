/** Maps award slug → i18n translation key prefix */
const SLUG_TO_KEY: Record<string, string> = {
	'top-talent': 'awards.topTalent',
	'top-project': 'awards.topProject',
	'top-project-leader': 'awards.topProjectLeader',
	'best-manager': 'awards.bestManager',
	'signature-2025-creator': 'awards.signature',
	mvp: 'awards.mvp',
};

/** Returns the i18n key prefix for a given award slug, e.g. "awards.topTalent" */
export function getAwardKeyPrefix(slug: string): string | undefined {
	return SLUG_TO_KEY[slug];
}
