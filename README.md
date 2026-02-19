# Mohsen's Family — Register & Login Demo

This is a minimal static demo of a registration and login flow using browser `localStorage` and client-side SHA-256 password hashing.

Files:
- `index.html` — Home page
- `register.html` — Create an account
- `login.html` — Sign in
- `dashboard.html` — Simple protected area after login
- `styles.css` — Styles
- `app.js` — Client-side auth helpers (hashing, session)

How to use:
1. Open `index.html` in a browser.
2. Register a new account on `register.html`.
3. Login at `login.html` and view `dashboard.html`.

Notes:
- This is a demo only. Do NOT use client-side storage for real production authentication.
- For production, use a proper backend with secure authentication, salted password hashing, and HTTPS.
