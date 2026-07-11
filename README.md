# Adrian Obadiah — Portfolio

Personal portfolio website for **Adrian Obadiah**, full-stack developer based in Suva, Fiji.
Built as Task 1 of the Future Interns full-stack fellowship (`futures_fs_01`).

## Design

A clean, professional single-page site — no frameworks, no build step:

- **Semantic HTML5** with accessible navigation (skip link, ARIA labels, keyboard-friendly)
- **Modern CSS** using design tokens (custom properties), light + dark themes, `color-mix()`, fluid `clamp()` typography
- **Vanilla JavaScript** for the theme toggle (persisted to `localStorage`), mobile menu, scroll-reveal animations, and nav scroll-spy — all respecting `prefers-reduced-motion`
- Fully responsive from mobile to desktop

## Structure

```
index.html          # Single-page site: hero, about, skills, projects, experience, contact
css/styles.css      # Design tokens + components, light/dark themes
js/main.js          # Theme, mobile nav, reveal-on-scroll, scroll-spy
assets/favicon.svg  # Monogram favicon
```

## Run locally

No dependencies — open `index.html` directly, or serve it:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Deploy

Static files only, so it deploys anywhere: GitHub Pages, Vercel, or Netlify with zero configuration.
