# Sun* Kudos Live Board - Test Viewpoints

## Overview
This is the main Live Board screen of Sun* Kudos system (`/kudos`). The following viewpoints cover the key testable areas: page access, hero banner with CTA, highlight carousel with filters, spotlight network graph, infinite-scroll kudos feed, and sidebar with stats/leaderboard.

## Viewpoints

| # | Viewpoint | Description |
|---|-----------|-------------|
| VP-01 | Access & Authentication | Page requires authentication; unauthenticated users are redirected to login; navigation from header "Sun* Kudos" link routes to `/kudos` |
| VP-02 | Highlight Carousel | Carousel displays center-focused kudo card with dimmed side cards; prev/next arrows navigate one card at a time; arrows disable at boundaries (first/last); pagination shows current/total |
| VP-03 | Filter Dropdowns | Hashtag and Department single-select filters apply to highlight kudos; active filter shows gold border; selecting null resets to show all; filters reset carousel to first card |
| VP-04 | CTA & Write Kudo | Pill-shaped CTA input with placeholder text and pencil icon; click opens Write Kudo modal or navigates to /kudos/write |
| VP-05 | Heart & Social Actions | Heart button toggles on/off (one per user per kudo); count updates immediately; copy link copies URL to clipboard with toast notification |
| VP-06 | Spotlight Board | D3 force-directed graph renders kudos relationships; total count displayed; node size proportional to kudos; search input highlights and centers matching node with debounce |
| VP-07 | Kudos Feed & Infinite Scroll | All Kudos feed displays cards with sender/receiver info, message (3-line clamp), images, hashtags; scrolling to bottom loads next page automatically |
| VP-08 | Sidebar & Secret Box | Stats overview shows 5 metrics; Secret Box button enabled when remaining > 0; opening decrements count; leaderboard shows top 10 recent gift recipients |
| VP-09 | Kudo Card Visual | Cards have cream background (#FFF8E1); vertical sender/receiver layout with avatar, name, badge, department; timestamp, title, message, images, hashtags, heart + copy link footer |
| VP-10 | Responsive Layout | Page layout adapts across desktop, tablet, and mobile breakpoints; all sections remain accessible and readable without horizontal overflow |
