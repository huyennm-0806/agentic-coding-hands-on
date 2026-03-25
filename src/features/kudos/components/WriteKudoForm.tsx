'use client';

import Icon from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';

import useWriteKudo from '../hooks/useWriteKudo';
import AnonymousCheckbox from './AnonymousCheckbox';
import HashtagSelector from './HashtagSelector';
import ImageUploader from './ImageUploader';
import RecipientSearch from './RecipientSearch';
import RichTextEditor from './RichTextEditor';
import TitleInput from './TitleInput';

type WriteKudoFormProps = {
	onClose: () => void;
};

/** Form container — orchestrates all form sections for the Viet Kudo modal. */
export default function WriteKudoForm({ onClose }: WriteKudoFormProps): React.ReactElement {
	const {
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
	} = useWriteKudo({ onClose });
	const { t } = useI18n();

	return (
		<div
			style={{
				width: 752,
				maxHeight: 'min(1012px, 90vh)',
				overflowY: 'auto',
				padding: 40,
				background: 'var(--color-form-bg)',
				borderRadius: 24,
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'flex-start',
				gap: 32,
				fontFamily: 'var(--font-montserrat), Montserrat, sans-serif',
			}}
			onClick={(e) => e.stopPropagation()}
		>
			{/* Title */}
			<h2
				id="write-kudo-title"
				style={{
					width: '100%',
					fontSize: 32,
					fontWeight: 700,
					lineHeight: '40px',
					color: '#00101A',
					textAlign: 'center',
					margin: 0,
				}}
			>
				{t('kudoForm.title')}
			</h2>

			{/* Nguoi nhan */}
			<RecipientSearch
				value={recipient}
				onChange={setRecipient}
				error={fieldErrors.recipient}
			/>

			{/* Danh hieu */}
			<TitleInput
				value={title}
				onChange={setTitle}
				error={fieldErrors.title}
			/>

			{/* Rich text editor */}
			<RichTextEditor
				content={bodyHtml}
				onContentChange={setBodyHtml}
				error={fieldErrors.bodyHtml}
			/>

			{/* Hashtag */}
			<HashtagSelector
				selectedHashtags={selectedHashtags}
				onHashtagsChange={setSelectedHashtags}
				error={fieldErrors.hashtags}
			/>

			{/* Image */}
			<ImageUploader images={images} onImagesChange={setImages} />

			{/* Anonymous checkbox */}
			<AnonymousCheckbox checked={isAnonymous} onChange={setIsAnonymous} />

			{/* Footer buttons */}
			<div style={{ display: 'flex', gap: 16, width: '100%', alignItems: 'center' }}>
				<button
					type="button"
					onClick={onClose}
					style={{
						height: 60,
						padding: '16px 40px',
						background: 'var(--color-btn-secondary-bg)',
						border: '1px solid var(--color-border-kudo)',
						borderRadius: 4,
						display: 'flex',
						alignItems: 'center',
						gap: 8,
						cursor: 'pointer',
						fontFamily: 'inherit',
						fontSize: 22,
						fontWeight: 700,
						color: '#00101A',
					}}
				>
					{t('kudoForm.cancel')}
					<Icon name="Close" size={24} alt="Close" />
				</button>

				<button
					type="button"
					onClick={handleSubmit}
					disabled={!canSubmit}
					style={{
						width: 502,
						height: 60,
						padding: 16,
						background: '#FFEA9E',
						border: 'none',
						borderRadius: 8,
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 8,
						cursor: canSubmit ? 'pointer' : 'not-allowed',
						opacity: canSubmit ? 1 : 0.4,
						fontFamily: 'inherit',
						fontSize: 22,
						fontWeight: 700,
						color: '#00101A',
					}}
				>
					{isSubmitting ? t('kudoForm.submitting') : t('kudoForm.submit')}
					<Icon name="Send" size={24} alt="Send" />
				</button>
			</div>
		</div>
	);
}
