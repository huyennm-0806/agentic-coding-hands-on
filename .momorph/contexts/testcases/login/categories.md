# Login - Test Categories

## ACCESSING

| # | Sub Category | Description |
|---|-------------|-------------|
| ACC-01 | Unauthenticated access | Unauthenticated user can access login page at `/login` |
| ACC-02 | Authenticated redirect | Authenticated user accessing `/login` is redirected to homepage |
| ACC-03 | Direct URL | User can reach login page via direct URL `/login` or redirect from protected pages |

## GUI

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| GUI-01 | Layout | Screen-wide layout | Full page layout: minimal header with logo and language selector, hero section with artwork background and login button, footer with copyright text |
| GUI-02 | Defaults | Login button default state | Login button is enabled by default with Google icon and "LOGIN With Google" text |

## FUNCTION

| # | Sub Category | Sub Sub Category | Description |
|---|-------------|------------------|-------------|
| FN-01 | Google login | Login button click | Clicking login button initiates Google OAuth authentication flow |
| FN-02 | Google login | OAuth success | Successful Google OAuth redirects user to homepage |
| FN-03 | Google login | OAuth failure | Failed Google OAuth keeps user on login page |
| FN-04 | Google login | Button disabled/loading | While OAuth is processing, button is disabled with loading spinner; dimmed appearance; no click response |
| FN-05 | Language selector | Open dropdown | Clicking language selector opens dropdown with VN/EN options |
| FN-06 | Language selector | Change language | Selecting VN or EN from dropdown changes interface language |
