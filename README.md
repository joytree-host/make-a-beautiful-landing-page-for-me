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

## 🎨 Design highlights

- Dark, modern aesthetic with a purple → cyan → mint gradient palette
- Custom fonts: **Sora** (display) + **Inter** (body) via Google Fonts
- Scroll-reveal animations using `IntersectionObserver`
- Sticky navbar that gains a frosted-glass effect on scroll
- Fully responsive (desktop → tablet → mobile) with a hamburger mobile menu
- Respects `prefers-reduced-motion`

## 📁 Project structure

```
.
├── index.html          # All page markup
├── css/
│   └── styles.css      # Full design system & responsive styles
├── js/
│   └── script.js       # Interactivity (nav, menu, animations, pricing, FAQ, form)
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
