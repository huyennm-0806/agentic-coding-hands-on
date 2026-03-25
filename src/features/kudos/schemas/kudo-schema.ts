import { z } from 'zod';

import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_SIZE_BYTES,
  MAX_TITLE_LENGTH,
} from '../constants';

export const createKudoSchema = z.object({
  receiver_id: z.number().int().positive(),
  title: z
    .string()
    .min(1, 'Title is required')
    .max(MAX_TITLE_LENGTH, `Title must be ${MAX_TITLE_LENGTH} characters or less`),
  content: z.string().min(1, 'Message body is required'),
  hashtag_ids: z
    .array(z.number().int().positive())
    .min(1, 'At least 1 hashtag is required')
    .max(5, 'Maximum 5 hashtags allowed'),
  image_urls: z.array(z.string().url()).max(5).default([]),
  is_anonymous: z.boolean().default(false),
});

export const userSearchQuerySchema = z.object({
  q: z.string().min(1, 'Search query is required').max(100),
});

export const imageUploadSchema = z.object({
  type: z.enum(ALLOWED_IMAGE_TYPES, {
    errorMap: () => ({ message: 'Only JPEG, PNG, GIF, and WebP images are allowed' }),
  }),
  size: z
    .number()
    .max(MAX_IMAGE_SIZE_BYTES, `Image must be smaller than ${MAX_IMAGE_SIZE_BYTES / 1024 / 1024}MB`),
});

export type CreateKudoInput = z.infer<typeof createKudoSchema>;
export type UserSearchQuery = z.infer<typeof userSearchQuerySchema>;
