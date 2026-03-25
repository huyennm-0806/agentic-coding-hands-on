# Viết Kudo - Specification

## 1. Screen Overview
- **Screen Name:** Viết Kudo (Write Kudo)
- **Purpose:** Modal form for composing and sending a kudos/appreciation message to a colleague
- **User Access:** Authenticated users only
- **Navigation:** Click CTA input on Kudos Live Board, or navigate to /kudos/write, or click widget button

## 2. UI Elements

### 2.1 Modal Title (A)
- **Type:** label
- **Description:** "Gửi lời cám ơn và ghi nhận đến đồng đội" — centered, large text at top of modal. Not interactive.

### 2.2 Recipient Field (B)
- **Type:** text_form (search dropdown)
- **Label:** "Người nhận" + "*" (required)
- **Placeholder:** "Tìm kiếm"
- **Description:** Search input with dropdown icon. Type to filter suggestions (autocomplete). Select a colleague. Empty = blocked from submission. Red border on error.

### 2.3 Recipient Search Input (B.2)
- **Type:** text_form
- **Placeholder:** "Tìm kiếm"
- **Description:** 514×56px input. Dropdown icon on right. Autocomplete on typing (min 1 char). Click item to select. Error: red border + message when empty.
- **Required:** Yes
- **Min Length:** 1 character for search

### 2.4 Rich Text Toolbar (C)
- **Type:** toolbar with 6 buttons
- **Description:** Formatting tools: Bold (C.1), Italic (C.2), Strikethrough (C.3), Numbered List (C.4), Link (C.5), Quote (C.6). Each toggles formatting on selected text.

### 2.5 Bold Button (C.1)
- **Type:** toggle button
- **Description:** "B" icon. Click toggles bold on selected/new text.

### 2.6 Italic Button (C.2)
- **Type:** toggle button
- **Description:** "I" icon. Click toggles italic on selected/new text.

### 2.7 Strikethrough Button (C.3)
- **Type:** toggle button
- **Description:** "S" icon. Click toggles strikethrough on selected/new text.

### 2.8 Numbered List Button (C.4)
- **Type:** toggle button
- **Description:** List icon. Click toggles numbered list on selected/new text.

### 2.9 Link Button (C.5)
- **Type:** button
- **Description:** Link icon. Click opens URL input dialog to insert/edit hyperlink.

### 2.10 Quote Button (C.6)
- **Type:** toggle button
- **Description:** Quote icon. Click toggles blockquote on selected/new text.

### 2.11 Text Area (D)
- **Type:** text_form (rich text editor)
- **Placeholder:** "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!"
- **Description:** Rich text editor with formatting support. Supports @mention (type "@" + name to suggest colleagues). Required field.
- **Required:** Yes

### 2.12 Hint Text (D.1)
- **Type:** label
- **Description:** 'Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác'. Always visible below textarea.

### 2.13 Hashtag Field (E)
- **Type:** text_form (multi-select)
- **Label:** "Hashtag" + "*" (required)
- **Description:** "+" button opens dropdown. Select hashtags as chips. Click "x" on chip to remove. Min 1, max 5 hashtags. Required.

### 2.14 Hashtag Tag Group (E.2)
- **Type:** tag_group
- **Description:** Selected hashtags displayed as chips with remove button. Max 5, required (min 1).

### 2.15 Image Upload (F)
- **Type:** image_upload
- **Label:** "Image"
- **Description:** "+ Image" button opens file picker. Thumbnails with "x" delete button. Max 5 images. When 5 reached, hide add button. Not required.

### 2.16 Image Thumbnails (F.2-F.4)
- **Type:** image_thumbnail
- **Description:** Thumbnail previews of uploaded images with "x" remove button.

### 2.17 Add Image Button (F.5)
- **Type:** button (icon_text)
- **Description:** "+ Image" with "Tối đa 5" note. Click opens file picker. Hidden when 5 images uploaded.

### 2.18 Anonymous Checkbox (G)
- **Type:** checkbox
- **Description:** "Gửi lời cám ơn và ghi nhận ẩn danh". Toggle anonymous mode. When enabled, shows text field for anonymous name.

### 2.19 Cancel Button (H.1)
- **Type:** button (icon_text)
- **Description:** "Hủy" + close icon. Click closes modal, discards all changes. Always enabled.

### 2.20 Submit Button (H.2)
- **Type:** button (icon_text)
- **Description:** "Gửi" — gold background, primary action. Click validates and submits. Disabled when required fields (Recipient, content, hashtag) not filled. Shows loading state during submission.

## 3. Validation Rules

### 3.1 Recipient (B.2)
- **Required:** Yes
- **Format:** Must select from autocomplete list
- **Error:** Red border + error message when empty on submit

### 3.2 Message Content (D)
- **Required:** Yes
- **Format:** Rich text (HTML)
- **Error:** Cannot submit when empty

### 3.3 Hashtags (E)
- **Required:** Yes (min 1)
- **Max:** 5 hashtags
- **Error:** Cannot submit when 0 hashtags selected

### 3.4 Images (F)
- **Required:** No
- **Max:** 5 images
- **Allowed types:** JPEG, PNG, GIF, WebP
- **Max size:** 5MB per image
- **Error:** Toast notification on invalid type or size

### 3.5 Submit Button State
- **Disabled:** When Recipient OR Content OR Hashtag is empty
- **Enabled:** When all three required fields are filled

## 4. User Interactions

### 4.1 Recipient Search
- **Trigger:** Type in search input
- **Behavior:** Autocomplete suggestions filter by typed characters. Click suggestion to select.

### 4.2 Toolbar Formatting (C.1-C.6)
- **Trigger:** Click toolbar button
- **Behavior:** Toggle formatting (bold/italic/strikethrough/list/quote) on selected text or new input. Link button opens URL dialog.

### 4.3 @Mention
- **Trigger:** Type "@" + name in textarea
- **Behavior:** Shows colleague suggestions. Select to insert mention.

### 4.4 Add Hashtag
- **Trigger:** Click "+ Hashtag" button
- **Behavior:** Opens dropdown. Select item creates chip. Click "x" on chip removes it.

### 4.5 Upload Image
- **Trigger:** Click "+ Image" button
- **Behavior:** Opens file picker. Selected file uploads and shows thumbnail. Invalid files show toast error.

### 4.6 Remove Image
- **Trigger:** Click "x" on thumbnail
- **Behavior:** Removes image from list. Re-shows add button if below max.

### 4.7 Toggle Anonymous
- **Trigger:** Click checkbox
- **Behavior:** Enables/disables anonymous mode. When enabled, shows anonymous name field.

### 4.8 Cancel
- **Trigger:** Click "Hủy" button
- **Behavior:** Closes modal, discards all changes.

### 4.9 Submit
- **Trigger:** Click "Gửi" button (when enabled)
- **Behavior:** Validates form. Shows loading. On success: closes modal. On failure: shows error.

## 5. Security Considerations
- Only authenticated users can access the write kudo form
- Image uploads validated server-side for type and size
- Content sanitized (DOMPurify) before storage
