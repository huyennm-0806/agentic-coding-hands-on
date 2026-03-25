# Login - Specification

## 1. Screen Overview
- **Screen Name:** Login
- **Purpose:** Authentication page for SAA 2025 — allows users to sign in via Google OAuth
- **User Access:** Unauthenticated users only. Authenticated users should be redirected away.
- **Navigation:** Direct URL `/login`, or redirect from protected pages when not authenticated

## 2. UI Elements

### 2.1 Header (A)
- **Type:** navigation
- **Description:** Minimal header with logo (non-interactive) and language selector (VN with flag + chevron).

### 2.2 Logo (A.1)
- **Type:** logo
- **Description:** "Sun Annual Awards 2025" logo, top-left. Not interactive.

### 2.3 Language Selector (A.2)
- **Type:** button (toggle)
- **Description:** Displays current language "VN" with flag icon and chevron. Click opens language dropdown. Hover: highlight + cursor change.

### 2.4 Hero Section (B)
- **Type:** hero
- **Description:** Full artwork background with "ROOT FURTHER" title, description text, and login button.

### 2.5 Key Visual (B.1)
- **Type:** hero_banner
- **Description:** Background decorative artwork with "ROOT FURTHER" title.

### 2.6 Content Text (B.2)
- **Type:** info_block
- **Description:** Two lines: "Bắt đầu hành trình của bạn cùng SAA 2025." and "Đăng nhập để khám phá!". Static, guides user to login button.

### 2.7 Login Button (B.3)
- **Type:** button (icon_text)
- **Description:** "LOGIN With Google" with Google icon. Click initiates Google OAuth flow. Disabled state: dimmed, no click response. Loading state: shows loading spinner.
- **Placeholder:** N/A
- **Default Value:** Enabled

### 2.8 Footer (D)
- **Type:** label
- **Description:** Copyright text "Bản quyền thuộc về Sun* © 2025". Static, no interaction. Fixed at bottom.

## 3. Validation Rules

### 3.1 Google OAuth
- **Required:** User must have a valid Google account
- **Error:** If authentication fails, user stays on login page (implicit from OAuth flow)

## 4. User Interactions

### 4.1 Login Button Click
- **Element:** B.3
- **Trigger:** Click
- **Behavior:** Opens Google OAuth authentication flow. On success: redirects to homepage. While processing: button disabled with loading indicator.
- **Error:** OAuth failure keeps user on login page.

### 4.2 Language Selector
- **Element:** A.2
- **Trigger:** Click
- **Behavior:** Opens dropdown to select language (VN/EN). Changes interface language.

## 5. Security Considerations
- Authenticated users accessing /login should be redirected to homepage
- Google OAuth handles credential security
- No password fields or local authentication
