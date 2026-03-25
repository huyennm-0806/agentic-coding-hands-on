import { z } from 'zod';

/** Query params for GET /api/kudos (feed) */
export const kudosFeedQuerySchema = z.object({
	page: z.coerce.number().int().min(1).default(1),
	limit: z.coerce.number().int().min(1).max(50).default(10),
});

/** Query params for GET /api/kudos/highlight */
export const highlightQuerySchema = z.object({
	page: z.coerce.number().int().min(1).default(1),
	limit: z.coerce.number().int().min(1).max(50).default(50),
	hashtag_id: z.coerce.number().int().positive().optional(),
	department_id: z.coerce.number().int().positive().optional(),
});

/** Params for POST /api/kudos/[id]/heart */
export const heartParamsSchema = z.object({
	id: z.coerce.number().int().positive(),
});

/** Response for POST /api/kudos/secret-box/open */
export const secretBoxResponseSchema = z.object({
	icon_name: z.string(),
	icon_url: z.string(),
	is_new: z.boolean(),
	collected_count: z.number().int(),
	total_types: z.number().int(),
});

export type KudosFeedQuery = z.infer<typeof kudosFeedQuerySchema>;
export type HighlightQuery = z.infer<typeof highlightQuerySchema>;
export type HeartParams = z.infer<typeof heartParamsSchema>;
