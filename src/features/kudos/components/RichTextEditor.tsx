'use client';

import Icon from '@/components/ui/Icon';
import type { IconName } from '@/components/ui/Icon';
import { useI18n } from '@/libs/i18n';
import Link from 'next/link';
import { useCallback } from 'react';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TiptapLink from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';

type RichTextEditorProps = {
	content: string;
	onContentChange: (html: string) => void;
	error?: string;
};

type ToolbarButton = {
	icon: IconName;
	label: string;
	action: () => void;
	isActive: () => boolean;
};

/** Tiptap rich-text editor with formatting toolbar + community standards link. */
export default function RichTextEditor({
	content,
	onContentChange,
	error,
}: RichTextEditorProps): React.ReactElement {
	const { t } = useI18n();
	const editor = useEditor({
		immediatelyRender: false,
		extensions: [
			StarterKit.configure({
				orderedList: {},
				blockquote: {},
				bold: {},
				italic: {},
				strike: {},
			}),
			Underline,
			TiptapLink.configure({ openOnClick: false }),
			Placeholder.configure({
				placeholder: t('kudoForm.editor.placeholder'),
			}),
		],
		content,
		onUpdate: ({ editor: e }) => {
			onContentChange(e.getHTML());
		},
		editorProps: {
			attributes: {
				style: [
					'width: 100%',
					'height: 200px',
					'min-height: 120px',
					'padding: 16px 24px',
					'outline: none',
					'font-family: inherit',
					'font-size: 16px',
					'font-weight: 700',
					'line-height: 24px',
					'letter-spacing: 0.15px',
					'color: #00101A',
					'overflow-y: auto',
				].join('; '),
			},
		},
	});

	const handleLinkInsert = useCallback((): void => {
		if (!editor) return;
		const url = window.prompt('Enter URL');
		if (url) {
			editor.chain().focus().setLink({ href: url }).run();
		}
	}, [editor]);

	const borderColor = error ? '#CF1322' : '#998C5F';

	const toolbarButtons: ToolbarButton[] = editor
		? [
				{ icon: 'Bold', label: t('kudoForm.editor.bold'), action: () => editor.chain().focus().toggleBold().run(), isActive: () => editor.isActive('bold') },
				{ icon: 'Italic', label: t('kudoForm.editor.italic'), action: () => editor.chain().focus().toggleItalic().run(), isActive: () => editor.isActive('italic') },
				{ icon: 'Strikethrough', label: t('kudoForm.editor.strikethrough'), action: () => editor.chain().focus().toggleStrike().run(), isActive: () => editor.isActive('strike') },
				{ icon: 'NumberList', label: t('kudoForm.editor.orderedList'), action: () => editor.chain().focus().toggleOrderedList().run(), isActive: () => editor.isActive('orderedList') },
				{ icon: 'LinkIcon', label: t('kudoForm.editor.link'), action: handleLinkInsert, isActive: () => editor.isActive('link') },
				{ icon: 'Quote', label: t('kudoForm.editor.blockquote'), action: () => editor.chain().focus().toggleBlockquote().run(), isActive: () => editor.isActive('blockquote') },
			]
		: [];

	return (
		<div style={{ width: '100%' }}>
			{/* Toolbar row */}
			<div
				style={{
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'space-between',
				}}
			>
				<div style={{ display: 'flex' }}>
					{toolbarButtons.map((btn, i) => {
						const isFirst = i === 0;
						const isLast = i === toolbarButtons.length - 1;
						const active = btn.isActive();
						return (
							<button
								key={btn.label}
								type="button"
								onClick={btn.action}
								title={btn.label}
								aria-pressed={active}
								style={{
									height: 40,
									padding: '10px 16px',
									background: active ? 'rgba(153,140,95,0.2)' : 'transparent',
									border: `1px solid ${borderColor}`,
									borderLeft: isFirst ? `1px solid ${borderColor}` : 'none',
									borderRadius: isFirst
										? '8px 0 0 0'
										: isLast
											? '0 8px 0 0'
											: '0',
									cursor: 'pointer',
									display: 'flex',
									alignItems: 'center',
									justifyContent: 'center',
								}}
							>
								<Icon name={btn.icon} size={20} alt={btn.label} />
							</button>
						);
					})}
				</div>
				<Link
					href="/community-standards"
					style={{
						color: '#E46060',
						fontSize: 16,
						fontWeight: 700,
						textDecoration: 'underline',
						fontFamily: 'inherit',
					}}
				>
					{t('kudoForm.editor.communityStandards')}
				</Link>
			</div>

			{/* Editor area */}
			<div
				style={{
					width: '100%',
					background: '#FFF',
					border: `1px solid ${borderColor}`,
					borderTop: 'none',
					borderRadius: '0 0 8px 8px',
				}}
			>
				<EditorContent editor={editor} />
			</div>

			{/* Hint text */}
			<p
				style={{
					fontSize: 16,
					fontWeight: 700,
					lineHeight: '24px',
					color: '#00101A',
					textAlign: 'center',
					marginTop: 8,
					marginBottom: 0,
				}}
			>
				{t('kudoForm.editor.mentionHint')}
			</p>

			{error && (
				<span
					aria-live="polite"
					style={{ fontSize: 14, fontWeight: 700, color: '#CF1322', marginTop: 4, display: 'block' }}
				>
					{error}
				</span>
			)}
		</div>
	);
}
