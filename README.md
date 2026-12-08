# Nadia Ejaz — Personal Portfolio

A responsive personal portfolio website showcasing my work in **Graphic Design** (branding, print & editorial layouts, social media campaigns, and book covers) alongside my journey in **Full-Stack Development (FDE)**.

## Features

- **Modern Editorial Design:** Royal Navy (`#212B45`), crisp porcelain, and warm terracotta (`#c66847`) palette paired with **Cormorant Garamond** and **Plus Jakarta Sans** typography.
- **Floating Pill Navigation:** Frosted-glass floating navbar with active section highlighting, responsive mobile drawer, and a built-in **Light / Dark Mode** toggle persisted in `localStorage`.
- **Interactive Portfolio Gallery:** Category filter tabs (`All Work`, `Branding`, `Print & Editorial`, `Social & Promo`) and a full-screen **Lightbox Modal** with keyboard (`Esc`, `←`, `→`) and click navigation.
- **Glassmorphic UI & Motion:** Subtle glassmorphism button styling, custom inline SVG icons, and smooth scroll-reveal animations (`IntersectionObserver` with `prefers-reduced-motion` support).
- **Fully Responsive:** Tailored layouts across desktop, tablet, and mobile screens.

## Tech Stack

- **HTML5** — Semantic markup and accessible landmarks
- **CSS3** — Custom properties (theming & dark mode), CSS Grid/Flexbox, backdrop blur, and responsive media queries
- **Vanilla JavaScript** — Theme switcher, active nav tracking, scroll reveals, gallery filtering, and lightbox controls

## Project Structure

```text
Portfolio/
├── index.html          # Main page structure & inline SVG icons
├── style.css           # Editorial styling, light/dark themes & responsive rules
├── script.js           # Theme toggle, filtering, lightbox & scroll animations
├── my-photo.jpg        # Hero portrait image
├── Images/             # Portfolio design showcase assets
│   ├── design1.jpg     # Logo & Branding (Hunza Heaven Tours)
│   ├── design2.jpg     # Editorial Brochure Layout
│   ├── design3.jpg     # Product & Menu Promotion
│   ├── design4.jpg     # Creative Travel Poster (Hunza)
│   ├── design5.jpg     # Children's Book Cover Design
│   └── design6.jpg     # Social Campaign Graphic
└── README.md
```

## Getting Started

No build step or dependencies are required:

1. Clone or download this repository:
   ```bash
   git clone https://github.com/nadiapy/Portfolio.git
   ```
2. Open `index.html` directly in your browser (or launch it with VS Code **Live Server**).

## Author

**Nadia Ejaz** — Graphic Designer & FDE Student

---

&copy; 2026 Nadia Ejaz. All Rights Reserved.
