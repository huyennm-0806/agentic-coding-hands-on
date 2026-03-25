# Viet Kudo - Test Categories

## ACCESSING

| # | Sub Category | Description |
|---|-------------|-------------|
| ACC-01 | Authentication required | Modal is only accessible to authenticated users; unauthenticated users cannot open it |
| ACC-02 | Modal access from live board | User can open Write Kudo modal by clicking CTA input on Kudos Live Board |

## GUI

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| GUI-01 | Layout | Screen-wide layout | Modal displays: title (A), recipient field (B), toolbar (C), textarea (D), hint text (D.1), hashtag field (E), image upload (F), anonymous checkbox (G), cancel/submit buttons (H); all elements render in correct order |
| GUI-02 | Placeholders | Recipient placeholder | Recipient search input displays placeholder text "Tim kiem" |
| GUI-03 | Placeholders | Textarea placeholder | Rich text editor displays placeholder text "Hay gui gam loi cam on va ghi nhan den dong doi tai day nhe!" |
| GUI-04 | Defaults | Submit button disabled | Submit button ("Gui") is disabled by default when required fields are empty |
| GUI-05 | States | Add image button visibility | Add image button ("+ Image") is hidden when 5 images are uploaded |

## FUNCTION

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| FN-01 | Recipient search | Autocomplete | Typing in recipient field triggers autocomplete suggestions filtered by typed characters |
| FN-02 | Recipient search | Required validation | Submitting with empty recipient shows red border and error message |
| FN-03 | Toolbar buttons | Bold (C.1) | Click Bold button toggles bold formatting on selected/new text |
| FN-04 | Toolbar buttons | Italic (C.2) | Click Italic button toggles italic formatting on selected/new text |
| FN-05 | Toolbar buttons | Strikethrough (C.3) | Click Strikethrough button toggles strikethrough formatting on selected/new text |
| FN-06 | Toolbar buttons | Numbered List (C.4) | Click Numbered List button toggles numbered list formatting on selected/new text |
| FN-07 | Toolbar buttons | Link (C.5) | Click Link button opens URL input dialog to insert/edit hyperlink |
| FN-08 | Toolbar buttons | Quote (C.6) | Click Quote button toggles blockquote formatting on selected/new text |
| FN-09 | @mention | Mention suggestion | Typing "@" + name in textarea shows colleague suggestions; selecting inserts mention |
| FN-10 | Hashtag | Add hashtag | Click "+" button opens dropdown; selecting item adds hashtag chip |
| FN-11 | Hashtag | Remove hashtag | Click "x" on hashtag chip removes it |
| FN-12 | Hashtag | Required validation | Cannot submit when 0 hashtags are selected |
| FN-13 | Hashtag | Max 5 | Cannot add more than 5 hashtags |
| FN-14 | Image upload | Upload image | Click "+ Image" button opens file picker; selected valid file uploads and shows thumbnail |
| FN-15 | Image upload | Remove image | Click "x" on image thumbnail removes it and re-shows add button if below max |
| FN-16 | Image upload | Max 5 and hide button | When 5 images uploaded, add button is hidden |
| FN-17 | Image upload | Type validation | Uploading non-allowed file type (not JPEG/PNG/GIF/WebP) shows toast error |
| FN-18 | Image upload | Size validation | Uploading file exceeding 5MB shows toast error |
| FN-19 | Anonymous | Toggle anonymous | Clicking anonymous checkbox toggles anonymous mode; when enabled shows anonymous name field |
| FN-20 | Cancel | Close modal | Click "Huy" button closes modal and discards all changes |
| FN-21 | Submit | Validation all required | Submit validates recipient, content, and hashtag are filled before sending |
| FN-22 | Submit | Disabled to enabled transition | Submit button transitions from disabled to enabled when all required fields are filled |
| FN-23 | Submit | Loading state | Submit button shows loading state during form submission |
| FN-24 | Submit | Success closes modal | On successful submission, modal closes |
