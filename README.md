# Nebula — Landing Page

A beautiful, modern, fully responsive landing page for a fictional SaaS product called **Nebula** (an all-in-one workspace for modern teams).

Built with pure HTML, CSS, and vanilla JavaScript — no frameworks, no build step, no dependencies.

## ✨ Features

- **Hero section** with animated fake-app mockup, floating notification cards, and animated stat counters
- **Logo strip** for social proof
- **Features grid** — 6 feature cards with gradient icons and hover effects
- **How it works** — 3-step process section
- **Testimonials** — customer reviews with avatars and star ratings
- **Pricing** — 3 tiers with a working monthly/yearly billing toggle
- **FAQ** — accessible accordion (single-open)
- **CTA section** — working email capture form with success state
- **Footer** — full multi-column footer with social icons
- **Authentication** — beautiful sign up (`signup.html`) and sign in (`login.html`) pages with client-side account storage (localStorage), validation, password strength meter, show/hide password, and social sign-in buttons
- **Dashboard** — a full-featured, responsive workspace dashboard (`dashboard.html`) shown after logging in, with stat cards, animated charts, project list, activity feed, and a user menu with sign-out

## 🔐 How authentication works

This is a fully client-side demo — no backend required.

- Accounts are stored in `localStorage` under the `nebula_users` key.
- The logged-in session is stored under `nebula_session`.
- Signing up creates an account and redirects to the dashboard.
- Signing in validates the email/password against stored accounts and redirects to the dashboard.
- The dashboard redirects to `login.html` if no session exists; the sign-out button clears the session.
- "Sign in" / "Get started" buttons throughout the landing page link to the auth pages.
- The CTA form pre-fills the email on the signup page.

## 📁 Project structure

```
.
├── index.html          # Landing page markup
├── login.html          # Sign in page
├── signup.html         # Create account page
├── dashboard.html      # Workspace dashboard (after login/signup)
├── css/
│   ├── styles.css      # Landing page design system & responsive styles
│   ├── auth.css        # Auth pages (login / signup)
│   └── dashboard.css   # Dashboard layout & components
├── js/
│   ├── script.js       # Landing page interactivity
│   ├── auth.js         # Login / signup logic
│   └── dashboard.js    # Dashboard logic (guard, charts, menu, logout)
└── README.md
```

## 🚀 Getting started

No build tools required. Just open the page in a browser:

```bash
# Option 1 — open directly
open index.html

# Option 2 — serve locally with any static server
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 🛠 Customization

- **Branding**: Edit the brand name/logo in `index.html` and the CSS variables in `:root` inside `css/styles.css`.
- **Colors**: Change the `--primary`, `--accent`, and `--gradient-*` variables.
- **Content**: All copy lives in `index.html` — swap in your real product details, testimonials, and pricing.
- **Pricing amounts**: Update the `data-monthly` / `data-yearly` attributes on each `.amount` element.

## 📄 License

Free to use for any project.
