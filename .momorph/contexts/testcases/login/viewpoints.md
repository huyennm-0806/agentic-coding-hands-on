# Login - Test Viewpoints

## Overview
This is the authentication page for SAA 2025. The following minimal viewpoints cover the key testable areas of the login page (Google OAuth, language selector).

## Viewpoints

| # | Viewpoint | Description |
|---|-----------|-------------|
| VP-01 | Google OAuth Login | Login button triggers Google OAuth flow; successful authentication redirects to homepage; failed authentication keeps user on login page; button shows loading/disabled states during processing |
| VP-02 | Language Selector | Language selector toggle in header opens dropdown with VN/EN options; selecting a language changes the interface language |
| VP-03 | Access Control | Unauthenticated users can access /login; authenticated users are redirected away from /login to homepage |
