# Feature Specification: Viet Kudo (Write Kudos)

**Frame ID**: `520:11602`
**Frame Name**: `Viet Kudo`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-03-16
**Status**: Reviewed

---

## Overview

A modal dialog that allows authenticated users to compose and send a Kudo (appreciation message) to a colleague. The form collects a recipient, a custom title ("Danh hieu"), rich-text body content, hashtags, and optional images. The modal overlays the Homepage with a semi-transparent dark backdrop.

Related component: **Dropdown list hashtag** (frame `1002:13013`) - a multi-select dropdown for choosing up to 5 hashtags.

---

## User Scenarios & Testing

### User Story 1 - Send a Kudo with required fields (Priority: P1)

A logged-in user wants to write and send a Kudo to a colleague by filling in the recipient, title, message body, and at least one hashtag.

**Why this priority**: This is the core value proposition - sending appreciation messages is the primary purpose of this screen.

**Independent Test**: Open the Viet Kudo modal from FAB -> fill all required fields (recipient, danh hieu, message, hashtag) -> click "Gui" -> Kudo is submitted and modal closes.

**Acceptance Scenarios**:

1. **Given** the user is on the Homepage and clicks "Viet KUDOS" from the FAB or Thể lệ panel, **When** the modal opens, **Then** the Viet Kudo form is displayed as an overlay centered on the page with a dark backdrop (`rgba(0, 16, 26, 0.8)`).
2. **Given** the modal is open with all required fields empty, **When** the user clicks "Gui", **Then** the button is disabled and the form is not submitted.
3. **Given** the user has filled in Nguoi nhan, Danh hieu, message body, and selected at least 1 hashtag, **When** the user clicks "Gui", **Then** the Kudo is submitted via API, a loading state is shown, and the modal closes on success.
4. **Given** the form submission fails (network error, server error), **When** the error occurs, **Then** an error message is displayed and the modal remains open so the user can retry.

---

### User Story 2 - Select recipient via search dropdown (Priority: P1)

A user needs to find and select a colleague as the Kudo recipient using an autocomplete search field.

**Why this priority**: Without a recipient, no Kudo can be sent. This is a blocking required field.

**Independent Test**: Open modal -> type in "Nguoi nhan" search field -> see filtered suggestions -> select a user -> field displays selected user.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user types in the "Nguoi nhan" search input, **Then** a dropdown of matching users appears (autocomplete).
2. **Given** search results are showing, **When** the user clicks a result, **Then** the recipient is selected and the input shows the selected user's name.
3. **Given** no text has been typed, **When** the user clicks the dropdown arrow icon, **Then** a list of available users is shown.
4. **Given** the field is empty and the user attempts to submit, **When** validation runs, **Then** the field shows an error state (red border) indicating it is required.

---

### User Story 3 - Compose rich-text message (Priority: P1)

A user wants to write an appreciation message with formatting options (bold, italic, strikethrough, numbered list, link, quote).

**Why this priority**: The message body is the core content of a Kudo. Rich text formatting enhances expression.

**Independent Test**: Open modal -> click formatting toolbar buttons -> type text -> verify formatting is applied in the textarea.

**Acceptance Scenarios**:

1. **Given** the text editor is focused, **When** the user clicks the Bold (B) button, **Then** subsequently typed text is bold (toggle behavior).
2. **Given** the text editor is focused, **When** the user clicks the Italic (I) button, **Then** subsequently typed text is italic.
3. **Given** the text editor is focused, **When** the user clicks the Strikethrough (S) button, **Then** subsequently typed text has strikethrough.
4. **Given** the text editor is focused, **When** the user clicks the Number List button, **Then** a numbered list is started.
5. **Given** the text editor is focused, **When** the user clicks the Link button, **Then** a dialog opens to enter a URL, and the link is inserted.
6. **Given** the text editor is focused, **When** the user clicks the Quote button, **Then** a blockquote is applied to the current line/selection.
7. **Given** the user types "@ + name", **When** matching colleagues are found, **Then** a mention autocomplete dropdown appears.

---

### User Story 4 - Select hashtags from dropdown (Priority: P1)

A user needs to select 1-5 hashtags from a predefined list to categorize their Kudo.

**Why this priority**: Hashtags are required. The dropdown component (frame `1002:13013`) is the primary interaction for this field.

**Independent Test**: Open modal -> click "+ Hashtag" button -> dropdown opens with hashtag list -> select/deselect items -> chips appear in the form.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user clicks the "+ Hashtag Toi da 5" button, **Then** the hashtag dropdown (frame `1002:13013`) appears below the button.
2. **Given** the dropdown is open, **When** the user clicks an unselected hashtag, **Then** the item gets a gold highlight background (`rgba(255, 234, 158, 0.2)`) and a checkmark icon appears on the right.
3. **Given** the dropdown is open and an item is selected, **When** the user clicks it again, **Then** the item is deselected (highlight and checkmark removed).
4. **Given** 5 hashtags are already selected, **When** the user tries to select a 6th, **Then** selection is blocked (no more can be added).
5. **Given** hashtags have been selected, **When** the dropdown closes, **Then** the selected hashtags appear as chips in the form below the Hashtag label.
6. **Given** a hashtag chip is displayed, **When** the user clicks the "x" on the chip, **Then** the hashtag is removed from the selection.
7. **Given** no hashtags are selected and the user tries to submit, **When** validation runs, **Then** an error is shown indicating at least 1 hashtag is required.

**Hashtag list** (hardcoded, 8 items):
- #High-performing
- #BE PROFESSIONAL
- #BE OPTIMISTIC
- #BE A TEAM
- #THINK OUTSIDE THE BOX
- #GET RISKY
- #GO FAST
- #WASSHOI

---

### User Story 5 - Attach images (Priority: P2)

A user optionally attaches up to 5 images to their Kudo.

**Why this priority**: Images are optional and enhance the Kudo but are not required for core functionality.

**Independent Test**: Open modal -> click "+ Image" button -> select image files -> thumbnails appear -> remove an image via "x" button.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user clicks the "+ Image Toi da 5" button, **Then** a file picker opens for image selection.
2. **Given** images have been selected, **When** the images are added, **Then** 80x80 thumbnails appear in a row with a red "x" close button on each.
3. **Given** 5 images are already attached, **When** the limit is reached, **Then** the "+ Image" button is hidden.
4. **Given** an image thumbnail is displayed, **When** the user clicks the red "x" button, **Then** the image is removed from the list and the "+ Image" button reappears (if previously hidden).

---

### User Story 6 - Send anonymous Kudo (Priority: P2)

A user optionally chooses to send the Kudo anonymously.

**Why this priority**: Anonymous sending is an optional enhancement to the core flow.

**Independent Test**: Open modal -> check "Gui loi cam on va ghi nhan an danh" checkbox -> submit Kudo -> Kudo is sent with anonymous flag.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user checks the anonymous checkbox, **Then** the checkbox is checked and the Kudo will be sent anonymously.
2. **Given** the checkbox is checked, **When** the user unchecks it, **Then** the Kudo will be sent with the user's identity visible.

---

### User Story 7 - Cancel Kudo creation (Priority: P1)

A user wants to discard the form and close the modal without sending.

**Why this priority**: Users must be able to exit the modal at any time.

**Independent Test**: Open modal -> fill in some fields -> click "Huy" -> modal closes and no data is submitted.

**Acceptance Scenarios**:

1. **Given** the modal is open (with or without data), **When** the user clicks the "Huy" button (with close icon), **Then** the modal closes and all form data is discarded.
2. **Given** the modal is open, **When** the user presses Escape key, **Then** the modal closes.
3. **Given** the modal is open, **When** the user clicks the dark backdrop outside the form, **Then** the modal closes.

---

### User Story 8 - Enter custom title (Danh hieu) (Priority: P1)

A user enters a custom title/designation for their Kudo.

**Why this priority**: The title is a required field and becomes the Kudo's heading.

**Independent Test**: Open modal -> type in "Danh hieu" field -> see hint text below -> verify character input.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user focuses the "Danh hieu" input, **Then** the placeholder "Danh tang mot danh hieu cho dong doi" disappears and the user can type.
2. **Given** text has been entered, **When** viewing below the input, **Then** hint text is displayed: "Vi du: Nguoi truyen dong luc cho toi. Danh hieu se hien thi lam tieu de Kudos cua ban."
3. **Given** the field is empty and the user attempts to submit, **When** validation runs, **Then** the field shows an error state (red border) indicating it is required.

---

### Edge Cases

- What happens when the user has no internet connection during submission? -> Show error toast/message, keep modal open.
- What happens when the recipient search returns no results? -> Show "no results" state in dropdown.
- What happens when the uploaded image is too large or wrong format? -> Show validation error before adding to the list.
- What happens when the user navigates away while the modal is open? -> Modal closes, unsaved data is lost.
- What happens when the "Tieu chuan cong dong" (community standards) link is clicked? -> Navigates to a separate page (to be implemented later, out of scope for this screen). Use `<Link>` with target page TBD.
- What happens when the user tries to send a Kudo to themselves? -> Prevented (validation: recipient != sender). User should not appear in their own search results or be blocked on selection.
- What happens when the user double-clicks "Gui"? -> Prevent duplicate submissions (disable button during loading).
- What happens when the form content exceeds viewport height? -> Form container has overflow-y scroll with max-height constraint.

---

## UI/UX Requirements

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Dark Backdrop | Semi-transparent overlay (`rgba(0,16,26,0.8)`) covering the Homepage | Click to close modal |
| Form Container | Cream-colored card (`#FFF8E1`, 752px wide, rounded 24px, padding 40px) | Contains all form elements |
| Title | "Gui loi cam on va ghi nhan den dong doi" - centered heading | Display only |
| Nguoi nhan (Recipient) | Search input with dropdown arrow, label with asterisk | Type to search, click to select |
| Danh hieu (Title) | Text input with placeholder and hint text below | Type to fill |
| Rich Text Editor | Toolbar (B, I, S, List, Link, Quote) + textarea + "Tieu chuan cong dong" link | Formatting toggles, text input, @ mentions |
| Hashtag Section | Label + "+ Hashtag" button that opens Dropdown list hashtag component | Click to open dropdown, select/deselect |
| Image Section | Label + thumbnail row (80x80 each, max 5) + "+ Image" button | Upload, remove via "x" |
| Anonymous Checkbox | Checkbox with label "Gui loi cam on va ghi nhan an danh" | Toggle check |
| Cancel Button (Huy) | Secondary button with close icon + "Huy" text | Click to close modal |
| Send Button (Gui) | Primary gold button with send icon + "Gui" text, 502px wide | Click to submit, disabled when invalid |

### Navigation Flow

- **From**: Homepage (via FAB "Viet KUDOS" button or Thể lệ panel "Viet KUDOS" link)
- **To**: Homepage (on successful submit or cancel)
- **Triggers**: FAB expanded menu click, Thể lệ panel footer button click

### Visual Requirements

- Responsive breakpoints: Desktop-first (752px form width), should adapt for tablet/mobile
- Animations/Transitions: Modal fade-in/slide-in on open, fade-out on close
- Form scrollability: Form container has `max-height: ~90vh` with `overflow-y: auto` when content exceeds viewport

### Accessibility Requirements

- **Focus trap**: Tab key must cycle within the modal when open; focus cannot escape to background content.
- **Focus on open**: Focus moves to the first interactive element (Nguoi nhan search input) when the modal opens.
- **Focus on close**: Focus returns to the trigger element (FAB button) when the modal closes.
- **ARIA attributes**: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to the title element.
- **Keyboard navigation**: Escape closes modal. Tab/Shift+Tab navigates between form fields. Enter submits when focused on Send button.
- **Hashtag dropdown**: `role="listbox"`, items have `role="option"`, `aria-selected` for selected items. Arrow keys navigate items, Space/Enter toggles selection.
- **Screen reader**: Required fields announced with "required" attribute. Error messages announced via `aria-live="polite"` region.
- **Touch targets**: All interactive elements at least 44x44px per WCAG 2.5.5.

### State Management

- **Form state** (local): recipient (User | null), title (string), bodyHtml (string), selectedHashtags (Hashtag[]), images (File[]), isAnonymous (boolean)
- **UI state** (local): isSubmitting (boolean), isHashtagDropdownOpen (boolean), fieldErrors (Record<string, string>), isRecipientDropdownOpen (boolean)
- **Derived state**: isFormValid (computed from required fields), canSubmit (isFormValid && !isSubmitting)
- **Loading states**: isSubmitting (disables Send button, shows spinner), isSearching (shows loading in recipient dropdown), isUploadingImage (shows progress on thumbnail)
- **Error states**: fieldErrors per field (shown below input), submissionError (shown as toast/banner), searchError (shown in dropdown)

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST display the Viet Kudo modal as an overlay on the Homepage when triggered.
- **FR-002**: System MUST validate that Nguoi nhan, Danh hieu, message body, and at least 1 hashtag are filled before enabling the "Gui" button.
- **FR-003**: Users MUST be able to search and select a recipient via autocomplete.
- **FR-004**: Users MUST be able to format text using the rich-text toolbar (Bold, Italic, Strikethrough, Numbered List, Link, Quote).
- **FR-005**: Users MUST be able to select 1-5 hashtags from the predefined dropdown list.
- **FR-006**: Users MUST be able to attach up to 5 images (optional).
- **FR-007**: Users MUST be able to toggle anonymous sending via checkbox.
- **FR-008**: System MUST close the modal and discard data when "Huy" is clicked or Escape is pressed.
- **FR-009**: System MUST submit the Kudo via API when "Gui" is clicked with all required fields valid.
- **FR-010**: System MUST display the "Tieu chuan cong dong" link in red (#E46060) in the toolbar row. Clicking navigates to a separate page (TBD, out of scope).
- **FR-011**: Users MUST be able to use "@+name" to mention colleagues in the message body.

### Technical Requirements

- **TR-001**: Modal must have `z-index` higher than the Homepage content and FAB.
- **TR-002**: Form state must be managed client-side (React state / form library).
- **TR-003**: Rich text editor should use a library (e.g., Tiptap, Slate) for formatting support.
- **TR-004**: Image uploads must support common formats (JPEG, PNG, GIF, WebP) with reasonable size limits.
- **TR-005**: Recipient search must debounce API calls (300ms minimum).

### Field Validation Rules

| Field | Required | Type | Constraints |
|-------|----------|------|-------------|
| Nguoi nhan (recipient) | Yes | User reference | Must select from autocomplete, cannot be self |
| Danh hieu (title) | Yes | String | Min 1 char, max 100 chars |
| Message body | Yes | Rich text (HTML) | Min 1 char, supports Bold/Italic/Strikethrough/List/Link/Quote |
| Hashtags | Yes | Array of Hashtag | Min 1, max 5, from predefined list |
| Images | No | Array of File | Max 5 files, JPEG/PNG/GIF/WebP, max 5MB each |
| Anonymous | No | Boolean | Default: false |

### Key Entities

- **Kudo**: The appreciation message (recipient_id, sender_id, title, body_html, hashtags[], images[], is_anonymous)
- **User**: Sender and recipient (id, name, email, avatar_url, department)
- **Hashtag**: Predefined tag (id, label)

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /api/kudos | POST | Create a new Kudo | New |
| /api/users/search | GET | Search users for recipient autocomplete | New |
| /api/upload/image | POST | Upload image attachment | New |
| /api/users/me | GET | Get current user info (for sender context) | Exists |

> **Note**: Hashtag list is hardcoded (8 items), no API endpoint needed.

---

## Success Criteria

### Measurable Outcomes

- **SC-001**: User can successfully submit a Kudo with all required fields in under 60 seconds.
- **SC-002**: Form validation prevents submission of incomplete Kudos (0% invalid submissions).
- **SC-003**: Modal opens and closes smoothly without layout shifts or flickering.

---

## Out of Scope

- Editing or deleting a previously sent Kudo
- Kudo templates or pre-filled messages
- Real-time collaboration on Kudo writing
- Recipient notification system (handled by separate feature)
- Danh hieu dropdown with predefined titles (current design shows free-text input)
- "Tieu chuan cong dong" (community standards) destination page (link placeholder only)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`)
- [x] Database design completed (`.momorph/contexts/database-schema.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The background behind the modal shows a user profile card ("Bia") with avatar, name, badges, and department info - this is the Homepage content visible through the dark overlay.
- The "Tieu chuan cong dong" (community standards) link appears in red (#E46060) in the toolbar area, right-aligned next to the formatting buttons.
- The hint text below the Danh hieu field reads: "Vi du: Nguoi truyen dong luc cho toi. Danh hieu se hien thi lam tieu de Kudos cua ban."
- The hint text below the textarea reads: 'Ban co the "@ + ten" de nhac toi dong nghiep khac'
- All text in the form uses Montserrat Bold (700 weight).
- The asterisk (*) on required fields uses color #CF1322 and Noto Sans JP font.
