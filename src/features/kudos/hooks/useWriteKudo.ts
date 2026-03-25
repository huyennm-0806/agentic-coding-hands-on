'use client';

import { useI18n } from '@/libs/i18n';
import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';

import { createKudo } from '../services/kudo-service';
import type { CreateKudoPayload, FieldErrors, HashtagItem, Recipient } from '../types';

type UseWriteKudoOptions = {
	onClose: () => void;
};

type UseWriteKudoReturn = {
	recipient: Recipient | null;
	setRecipient: (r: Recipient | null) => void;
	title: string;
	setTitle: (t: string) => void;
	bodyHtml: string;
	setBodyHtml: (h: string) => void;
	selectedHashtags: HashtagItem[];
	setSelectedHashtags: (h: HashtagItem[]) => void;
	images: string[];
	setImages: (imgs: string[]) => void;
	isAnonymous: boolean;
	setIsAnonymous: (v: boolean) => void;
	fieldErrors: FieldErrors;
	isSubmitting: boolean;
	canSubmit: boolean;
	handleSubmit: () => Promise<void>;
};

/** Manages full form state, validation, and submission logic for writing a Kudo. */
export default function useWriteKudo({ onClose }: UseWriteKudoOptions): UseWriteKudoReturn {
	const { t } = useI18n();
	const [recipient, setRecipient] = useState<Recipient | null>(null);
	const [title, setTitle] = useState('');
	const [bodyHtml, setBodyHtml] = useState('');
	const [selectedHashtags, setSelectedHashtags] = useState<HashtagItem[]>([]);
	const [images, setImages] = useState<string[]>([]);
	const [isAnonymous, setIsAnonymous] = useState(false);
	const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const isBodyEmpty = (html: string): boolean => {
		const stripped = html.replace(/<[^>]*>/g, '').trim();
		return stripped.length === 0;
	};

	const isFormValid = useMemo((): boolean => {
		return (
			recipient !== null &&
			title.trim().length > 0 &&
			!isBodyEmpty(bodyHtml) &&
			selectedHashtags.length >= 1
		);
	}, [recipient, title, bodyHtml, selectedHashtags]);

	const canSubmit = isFormValid && !isSubmitting;

	const validate = useCallback((): FieldErrors => {
		const errors: FieldErrors = {};
		if (!recipient) errors.recipient = t('kudoForm.validation.recipient');
		if (!title.trim()) errors.title = t('kudoForm.validation.title');
		if (isBodyEmpty(bodyHtml)) errors.bodyHtml = t('kudoForm.validation.content');
		if (selectedHashtags.length === 0) errors.hashtags = t('kudoForm.validation.hashtags');
		return errors;
	}, [recipient, title, bodyHtml, selectedHashtags, t]);

	const handleSubmit = useCallback(async (): Promise<void> => {
		const errors = validate();
		setFieldErrors(errors);

		if (Object.keys(errors).length > 0) return;
		if (!recipient) return;

		setIsSubmitting(true);

		const payload: CreateKudoPayload = {
			receiver_id: recipient.id,
			title: title.trim(),
			content: bodyHtml,
			hashtag_ids: selectedHashtags.map((h) => h.id),
			image_urls: images,
			is_anonymous: isAnonymous,
		};

		try {
			await createKudo(payload);
			toast.success(t('kudoForm.success'));
			onClose();
		} catch {
			toast.error(t('kudoForm.error'));
		} finally {
			setIsSubmitting(false);
		}
	}, [validate, recipient, title, bodyHtml, selectedHashtags, images, isAnonymous, onClose, t]);

	return {
		recipient,
		setRecipient,
		title,
		setTitle,
		bodyHtml,
		setBodyHtml,
		selectedHashtags,
		setSelectedHashtags,
		images,
		setImages,
		isAnonymous,
		setIsAnonymous,
		fieldErrors,
		isSubmitting,
		canSubmit,
		handleSubmit,
	};
}
