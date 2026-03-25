# Viet Kudo - Test Viewpoints

## Overview
This is a modal form screen for composing and sending kudos/appreciation messages to colleagues. The following viewpoints cover the key testable areas.

## Viewpoints

| # | Viewpoint | Description |
|---|-----------|-------------|
| VP-01 | Access Control | Only authenticated users can access the Write Kudo modal; unauthenticated users are blocked |
| VP-02 | Recipient Selection | Recipient search input provides autocomplete suggestions, requires selection from dropdown, and shows validation error when empty |
| VP-03 | Rich Text Editing | Toolbar buttons (Bold, Italic, Strikethrough, Numbered List, Link, Quote) toggle formatting correctly on selected or new text; @mention shows colleague suggestions |
| VP-04 | Hashtag Management | Hashtag field allows adding/removing hashtag chips via dropdown; enforces min 1 and max 5 constraints; required for submission |
| VP-05 | Image Upload | Image upload supports adding up to 5 images (JPEG/PNG/GIF/WebP, max 5MB each); shows thumbnails with remove button; hides add button at max count |
| VP-06 | Form Submission | Submit button is disabled until all required fields (recipient, content, hashtag) are filled; shows loading state during submission; closes modal on success |
| VP-07 | Anonymous Mode | Anonymous checkbox toggles anonymous sending mode; when enabled, shows anonymous name field |
