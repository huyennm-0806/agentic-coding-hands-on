'use client';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES, MAX_IMAGES } from '../constants';
import { uploadImage } from '../services/kudo-service';
import SectionLabel from './SectionLabel';

type ImageUploaderProps = {
	images: string[];
	onImagesChange: (images: string[]) => void;
};

/** Image attachment grid with thumbnails, upload, and delete. */
export default function ImageUploader({
	images,
	onImagesChange,
}: ImageUploaderProps): React.ReactElement {
	const { t } = useI18n();
	const fileInputRef = useRef<HTMLInputElement>(null);
	const [isUploading, setIsUploading] = useState(false);

	const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
		const files = e.target.files;
		if (!files) return;

		const remaining = MAX_IMAGES - images.length;
		const filesToProcess = Array.from(files).slice(0, remaining);

		for (const file of filesToProcess) {
			if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
				toast.error(t('kudoForm.image.invalidType', { name: file.name }));
				continue;
			}
			if (file.size > MAX_IMAGE_SIZE_BYTES) {
				toast.error(t('kudoForm.image.tooLarge', { name: file.name }));
				continue;
			}

			setIsUploading(true);
			try {
				const url = await uploadImage(file);
				onImagesChange([...images, url]);
			} catch {
				toast.error(t('kudoForm.image.uploadFailed', { name: file.name }));
			} finally {
				setIsUploading(false);
			}
		}

		// Reset input so same file can be re-selected
		if (fileInputRef.current) fileInputRef.current.value = '';
	};

	const removeImage = (index: number): void => {
		onImagesChange(images.filter((_, i) => i !== index));
	};

	return (
		<div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, width: '100%' }}>
			<SectionLabel text={t('kudoForm.image.label')} />
			<div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
				{/* Thumbnails */}
				{images.map((url, i) => (
					<div key={url} style={{ position: 'relative', width: 80, height: 80 }}>
						<Image
							src={url}
							alt={t('kudoForm.image.attachedAlt', { index: String(i + 1) })}
							width={80}
							height={80}
							style={{
								borderRadius: 4,
								border: '1px solid #FFEA9E',
								objectFit: 'cover',
								width: 80,
								height: 80,
							}}
						/>
						<button
							type="button"
							onClick={() => removeImage(i)}
							style={{
								position: 'absolute',
								top: -6,
								right: -6,
								width: 20,
								height: 20,
								background: '#D4271D',
								borderRadius: '50%',
								border: 'none',
								cursor: 'pointer',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								padding: 0,
							}}
						>
							<Icon name="DeleteCircle" size={12} alt={t('kudoForm.image.removeAlt', { index: String(i + 1) })} />
						</button>
					</div>
				))}

				{/* Add button */}
				{images.length < MAX_IMAGES && (
					<button
						type="button"
						onClick={() => fileInputRef.current?.click()}
						disabled={isUploading}
						style={{
							minWidth: 80,
							height: 48,
							padding: '4px 12px',
							background: '#FFF',
							border: '1px solid #998C5F',
							borderRadius: 8,
							display: 'flex',
							flexDirection: 'column',
							alignItems: 'center',
							justifyContent: 'center',
							gap: 2,
							cursor: isUploading ? 'wait' : 'pointer',
							fontFamily: 'inherit',
							overflow: 'hidden',
						}}
					>
						<span style={{ display: 'flex', alignItems: 'center', gap: 2, whiteSpace: 'nowrap' }}>
							<Icon name="Plus" size={14} alt="" />
							<span style={{ fontSize: 14, fontWeight: 700, color: '#00101A' }}>
								{isUploading ? '...' : t('kudoForm.image.addButton')}
							</span>
						</span>
						<span style={{ fontSize: 11, fontWeight: 700, color: '#999', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>
							{t('kudoForm.image.maxCount', { max: String(MAX_IMAGES) })}
						</span>
					</button>
				)}

				<input
					ref={fileInputRef}
					type="file"
					accept="image/jpeg,image/png,image/gif,image/webp"
					multiple
					onChange={handleFileSelect}
					style={{ display: 'none' }}
				/>
			</div>
		</div>
	);
}
