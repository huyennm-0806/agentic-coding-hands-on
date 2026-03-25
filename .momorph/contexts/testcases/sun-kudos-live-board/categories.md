# Sun* Kudos Live Board - Test Categories

## ACCESSING

| # | Sub Category | Description |
|---|-------------|-------------|
| ACC-01 | Auth required | Page requires authentication; unauthenticated users are redirected to login page |
| ACC-02 | Navigation from header | User can reach Live Board by clicking "Sun* Kudos" link in header nav or navigating directly to `/kudos` |

## GUI

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| GUI-01 | Layout | Screen-wide layout | Full page layout: hero KV banner, highlight carousel section, spotlight board, all kudos feed, sidebar with stats and leaderboard; all sections render in correct order |
| GUI-02 | Placeholders | CTA placeholder | CTA write input displays placeholder text "Hom nay, ban muon gui loi cam on va ghi nhan den ai?" with pencil icon |
| GUI-03 | States | Carousel disabled arrows | At first card, prev arrow is disabled (opacity 0.3); at last card, next arrow is disabled (opacity 0.3) |
| GUI-04 | Visual rules | Card background #FFF8E1 | Kudo cards display cream background color #FFF8E1 |
| GUI-05 | Visual rules | Message 3-line truncation | Kudo card message text is truncated to max 3 lines with ellipsis when content overflows |
| GUI-06 | States | Responsive | Page layout adapts across desktop, tablet, and mobile breakpoints; carousel, feed, and sidebar reflow appropriately |

## FUNCTION

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| FN-01 | CTA interaction | CTA click opens modal | Clicking CTA write input opens Write Kudo modal or navigates to /kudos/write |
| FN-02 | Filter | Hashtag filter apply + reset | Selecting a hashtag filters highlight kudos; selecting null resets to show all; active state shows gold border |
| FN-03 | Filter | Department filter apply + reset | Selecting a department filters highlight kudos; selecting null resets to show all; active state shows gold border |
| FN-04 | Carousel navigation | Carousel prev/next navigation | Clicking prev/next arrows navigates one card at a time with smooth transition; pagination updates |
| FN-05 | Carousel navigation | Carousel boundary (first/last disabled) | Prev arrow disabled at first card; next arrow disabled at last card; both with opacity 0.3 |
| FN-06 | Social actions | Heart toggle + count | Heart button toggles on/off (one per user per kudo); count increments/decrements immediately; red filled when hearted |
| FN-07 | Social actions | Copy link + toast | Clicking copy link copies kudo URL to clipboard; toast notification "Da sao chep lien ket" appears |
| FN-08 | Spotlight | Spotlight search + highlight | Typing in spotlight search input (debounce 300ms) highlights matching node in graph, centers and zooms |
| FN-09 | Secret Box | Secret box open | Clicking "Mo Secret Box" opens random secret box; shows result; updates remaining count; disabled when 0 boxes |
| FN-10 | Feed | Infinite scroll load more | Scrolling to bottom of All Kudos feed loads next page of kudos automatically |
| FN-11 | Filter | Filter cross-component effect on carousel | Applying hashtag or department filter resets carousel to first card and updates displayed kudo cards |
