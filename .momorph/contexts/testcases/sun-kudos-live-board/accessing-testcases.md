# Sun* Kudos Live Board - ACCESSING Test Cases

| TC_ID | Sub_Category | Test_Objective | Precondition | Test_Data | Steps | Expected_Result | Priority |
|-------|-------------|----------------|--------------|-----------|-------|-----------------|----------|
| LB-ACC-001 | Auth required | Verify unauthenticated user is redirected to login | Browser is open; user is not authenticated | URL: `/kudos` | 1. Open browser 2. Navigate to `/kudos` without logging in | User is redirected to login page; Live Board is not accessible | High |
| LB-ACC-002 | Auth required | Verify authenticated user can access Live Board | User is logged in with valid credentials | URL: `/kudos` | 1. Log in with valid credentials 2. Navigate to `/kudos` | Live Board loads successfully showing hero banner, highlight carousel, spotlight board, kudos feed, and sidebar | High |
| LB-ACC-003 | Navigation from header | Verify navigation to Live Board via Sun* Kudos header link | User is authenticated and on another page (e.g., homepage) | N/A | 1. Navigate to homepage 2. Click "Sun* Kudos" link in header nav | User is navigated to `/kudos`; Live Board page loads with all sections visible | High |
| LB-ACC-004 | Navigation from header | Verify direct URL access to Live Board | User is authenticated | URL: `/kudos` | 1. Log in 2. Type `/kudos` directly in browser address bar 3. Press Enter | Live Board page loads successfully | Medium |
