# Login - ACCESSING Test Cases

| TC_ID | Sub_Category | Test_Objective | Precondition | Test_Data | Steps | Expected_Result | Priority |
|-------|-------------|----------------|--------------|-----------|-------|-----------------|----------|
| LG-ACC-001 | Unauthenticated access | Verify unauthenticated user can access login page | Browser is open; user is not authenticated | URL: `/login` | 1. Open browser 2. Navigate to `/login` | Login page loads successfully showing header with logo and language selector; hero section with "ROOT FURTHER" artwork and "LOGIN With Google" button; footer with copyright text | High |
| LG-ACC-002 | Authenticated redirect | Verify authenticated user is redirected away from login page | User is already authenticated with valid Google account | URL: `/login` | 1. Log in with valid Google account 2. Navigate to `/login` | User is automatically redirected to homepage; login page is not displayed | High |
| LG-ACC-003 | Direct URL | Verify login page is accessible via direct URL | Browser is open; user is not authenticated | URL: `/login` | 1. Type `/login` directly in browser address bar 2. Press Enter | Login page loads correctly at `/login` URL | High |
| LG-ACC-004 | Direct URL | Verify redirect to login from protected page when not authenticated | Browser is open; user is not authenticated | URL: any protected page | 1. Navigate to a protected page without being authenticated | User is redirected to `/login` page | High |
