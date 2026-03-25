# Homepage SAA - Test Categories

## ACCESSING

| # | Sub Category | Description |
|---|-------------|-------------|
| ACC-01 | Public access | Page is accessible without authentication at direct URL `/` |
| ACC-02 | Navigation from other pages | User can reach homepage by clicking logo or "About SAA 2025" link from any page |

## GUI

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| GUI-01 | Layout | Screen-wide layout | Full page layout: sticky header, hero banner (full-width), awards card grid, Kudos promo section, footer; all sections render in correct order |
| GUI-02 | Placeholders | None | No input fields exist on this page; no placeholder text to verify |
| GUI-03 | Defaults | Countdown at 00 | When countdown target is in the past, timer displays 00/00/00 and "Coming soon" label is hidden |
| GUI-04 | States | Responsive | Page layout adapts across desktop (3-col cards), tablet (2-col cards), and mobile (2-col cards); event info wraps; header stays sticky |
| GUI-05 | Visual rules | Description 2-line truncation | Award card description text is truncated to max 2 lines with ellipsis when content overflows |
| GUI-06 | Visual rules | Countdown zero-padding | Each countdown tile always displays exactly 2 digits with leading zeros (e.g., "05", "00") |

## FUNCTION

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| FN-01 | Header navigation | Logo click | Clicking logo navigates to homepage and scrolls to top |
| FN-02 | Header navigation | About SAA 2025 link | Click navigates to About SAA 2025; shows gold text + underline when active; if already active, scrolls to top |
| FN-03 | Header navigation | Awards Information link | Click navigates to Awards Information page |
| FN-04 | Header navigation | Sun* Kudos link | Click navigates to Sun* Kudos page |
| FN-05 | Header navigation | Hover state | Non-selected nav links show highlight background on hover |
| FN-06 | Countdown timer | Auto-update | Timer updates days/hours/minutes in real time (per minute) |
| FN-07 | Countdown timer | Reaching zero | When countdown reaches 0, all tiles show 00 and "Coming soon" label hides |
| FN-08 | CTA buttons | ABOUT AWARDS click | Click navigates to Awards Information page |
| FN-09 | CTA buttons | ABOUT KUDOS click | Click navigates to Sun* Kudos page |
| FN-10 | CTA buttons | Hover states | Buttons swap between normal and hover visual states |
| FN-11 | Award cards | Card click (image) | Clicking card image navigates to `/awards-information#[slug]` |
| FN-12 | Award cards | Card click (title) | Clicking card title navigates to `/awards-information#[slug]` |
| FN-13 | Award cards | Card click (Chi tiet link) | Clicking "Chi tiet" link navigates to `/awards-information#[slug]` |
| FN-14 | Award cards | Hover effect | Card lifts slightly with glow border on hover |
| FN-15 | Award cards | Anchor navigation | Browser auto-scrolls to the matching award detail section after navigation |
| FN-16 | Language selector | Change language | Click opens dropdown; selecting VN/EN changes interface language |
| FN-17 | Notification panel | Open panel | Click bell icon opens notification panel; red badge shows when unread notifications exist |
| FN-18 | User menu | Open menu | Click user icon opens dropdown with Profile, Sign out, Admin Dashboard (admin only) |
| FN-19 | User menu | Admin visibility | Admin Dashboard option only visible for users with admin role |
| FN-20 | Widget button | Open quick action | Click floating widget button opens quick action menu |
| FN-21 | Kudos promo | Chi tiet button | Click "Chi tiet" button in Kudos promo section navigates to Sun* Kudos page |
| FN-22 | Footer navigation | Logo click | Click footer logo navigates to homepage top |
| FN-23 | Footer navigation | Nav links | Footer nav links behave same as header nav links |
