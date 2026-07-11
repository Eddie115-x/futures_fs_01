# Adrian Obadiah — Portfolio

Personal portfolio website for **Adrian Obadiah**, full-stack developer based in Suva, Fiji.
Built as Task 1 of the Future Interns full-stack fellowship (`futures_fs_01`).

## Features

- **Collapsible sidebar navigation** — a left rail with section links, socials, and theme
  toggle; collapses to an icon rail on desktop (state persisted) and becomes an off-canvas
  drawer on mobile.
- **Built-in CMS** — `/admin.html` edits *everything* the site displays: hero, about,
  skills, projects, timeline, contact, navigation, socials, and footer. No server needed.
- **Light + dark themes**, fluid typography, scroll-reveal and scroll-spy — all respecting
  `prefers-reduced-motion`.
- **Zero dependencies** — semantic HTML, modern CSS (design tokens, `color-mix()`),
  vanilla JavaScript. Deploys as static files.

## How the CMS works

All content lives in one file: **`js/content-data.js`**. The site renders entirely from it.

1. Open `admin.html`, edit any section, and press **Save** (or Ctrl/Cmd+S).
   Changes apply instantly to the site *in your browser* (stored in `localStorage`).
2. To publish for everyone, press **Export content-data.js** and replace
   `js/content-data.js` in the repo with the downloaded file, then commit and push.
3. **Reset to published** discards local edits; **Import JSON** restores a backup.

> Note: the admin page is a client-side editor, not an authenticated backend — anyone can
> open it, but "Save" only ever affects their own browser. The published site can only be
> changed by committing to this repository.

## Structure

```
index.html          # Site shell: sidebar + section containers
admin.html          # CMS: edit all site content
css/styles.css      # Design tokens + components, light/dark themes, sidebar layout
css/admin.css       # CMS styles (built on the same tokens)
js/content-data.js  # ALL site content (published)
js/main.js          # Renders the site from content + sidebar/theme/scroll behaviour
js/admin.js         # CMS logic: forms, save/export/import/reset
assets/favicon.svg  # Monogram favicon
```

## Run locally

No dependencies — open `index.html` directly, or serve it:

```bash
python3 -m http.server 8080
# → http://localhost:8080          (site)
# → http://localhost:8080/admin.html  (CMS)
```

## Deploy

Static files only, so it deploys anywhere: GitHub Pages, Vercel, or Netlify with zero configuration.
