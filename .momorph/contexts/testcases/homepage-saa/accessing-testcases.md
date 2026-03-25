# Homepage SAA - ACCESSING Test Cases

| TC_ID | Sub_Category | Test_Objective | Precondition | Test_Data | Steps | Expected_Result | Priority |
|-------|-------------|----------------|--------------|-----------|-------|-----------------|----------|
| HP-ACC-001 | Public access | Verify homepage is accessible without login | Browser is open, user is not authenticated | URL: `/` | 1. Open browser 2. Navigate to `/` | Homepage loads successfully showing hero banner, awards section, and footer without requiring login | High |
| HP-ACC-002 | Public access | Verify homepage is accessible with authenticated user | User is logged in | URL: `/` | 1. Log in with valid credentials 2. Navigate to `/` | Homepage loads successfully; header shows user account icon and notification bell | Medium |
| HP-ACC-003 | Navigation from other pages | Verify navigation to homepage via logo click | User is on Awards Information page | N/A | 1. Navigate to Awards Information page 2. Click the SAA logo in the header | User is redirected to homepage (`/`); page scrolls to top | High |
| HP-ACC-004 | Navigation from other pages | Verify navigation to homepage via About SAA 2025 link | User is on Sun* Kudos page | N/A | 1. Navigate to Sun* Kudos page 2. Click "About SAA 2025" link in header | User is redirected to homepage (`/`); "About SAA 2025" link shows gold text with underline (active state) | High |
| HP-ACC-005 | Navigation from other pages | Verify navigation to homepage via footer logo | User is on any non-homepage page | N/A | 1. Navigate to Awards Information page 2. Scroll to footer 3. Click footer logo | User is redirected to homepage (`/`); page scrolls to top | Medium |
