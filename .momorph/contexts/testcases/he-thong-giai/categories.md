# He Thong Giai (Awards Information) - Test Categories

## ACCESSING

| # | Sub Category | Description |
|---|-------------|-------------|
| ACC-01 | Public access | Page is accessible without authentication at direct URL `/awards-information` |
| ACC-02 | Navigation from homepage | User can reach page by clicking award card or "ABOUT AWARDS" button from homepage |
| ACC-03 | Navigation from header | User can reach page by clicking "Awards Information" link in header from any page |
| ACC-04 | Anchor link access | Page is accessible via anchor URLs (e.g., `/awards-information#top-talent`) and auto-scrolls to the target section |

## GUI

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| GUI-01 | Layout | Screen-wide layout | Full page layout: sticky header, keyvisual banner (full-width), section title, two-column awards area (left nav + right cards), Kudos promo, footer; all sections render in correct order |
| GUI-02 | Award card elements | Image | Each award card displays a 336x336px image |
| GUI-03 | Award card elements | Title | Each award card displays the correct award title |
| GUI-04 | Award card elements | Description | Each award card displays the award description text |
| GUI-05 | Award card elements | Count | Each award card displays "So luong giai thuong" with correct count and unit (e.g., 10 Don vi, 02 Tap the, 03 Ca nhan) |
| GUI-06 | Award card elements | Value | Each award card displays "Gia tri giai thuong" with correct amount (e.g., 7M VND, 15M VND); Signature 2025 shows dual values (5M/8M VND) |
| GUI-07 | States | Responsive - Desktop | Desktop: two-column layout with sticky left nav and right award cards; banner spans full width |
| GUI-08 | States | Responsive - Mobile | Mobile: left nav becomes horizontal scrollable tabs; award cards stack vertically; banner crops center |

## FUNCTION

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| FN-01 | Left nav click | C.1 Top Talent | Click Top Talent nav item: smooth scroll to Top Talent section; item becomes active (gold + underline) |
| FN-02 | Left nav click | C.2 Top Project | Click Top Project nav item: smooth scroll to Top Project section; item becomes active |
| FN-03 | Left nav click | C.3 Top Project Leader | Click Top Project Leader nav item: smooth scroll to Top Project Leader section; item becomes active |
| FN-04 | Left nav click | C.4 Best Manager | Click Best Manager nav item: smooth scroll to Best Manager section; item becomes active |
| FN-05 | Left nav click | C.5 Signature 2025 - Creator | Click Signature 2025 nav item: smooth scroll to Signature 2025 section; item becomes active |
| FN-06 | Left nav click | C.6 MVP | Click MVP nav item: smooth scroll to MVP section; item becomes active |
| FN-07 | Scroll-spy | Auto-highlight | As user scrolls through award sections, corresponding nav item auto-highlights (40% visibility threshold) |
| FN-08 | Anchor link navigation | Hash URL scroll | Navigating to `/awards-information#[slug]` auto-scrolls to the corresponding award section on page load |
| FN-09 | Sticky nav | Sticky behavior | Left nav stays sticky at top: 96px (80px header + 16px clearance) while scrolling through content area |
| FN-10 | Kudos promo | Chi tiet button click | Click "Chi tiet" button in Sun* Kudos promo block navigates to Sun* Kudos page |
| FN-11 | Left nav hover | Hover state | Non-active nav items show highlight background effect on hover |
| FN-12 | Left nav click | Keyboard Enter | Pressing Enter on focused nav item triggers same scroll behavior as click |
| FN-13 | Left nav click | Reduced motion | When prefers-reduced-motion is enabled, nav click performs instant scroll instead of smooth scroll |
