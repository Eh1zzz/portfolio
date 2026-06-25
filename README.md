# Portfolio — Ehichioya Amedu

A fast, static portfolio (plain HTML/CSS/JS) showcasing development work from
GitHub and design work from Figma. No build step, no framework.

**Live:** _deployed via GitHub Pages_

## Editing

Everything on the site is rendered from a single file: **`data.js`**.
Update your name, role, bio, contact, skills, featured projects and Figma
embeds there — nothing else needs touching.

- **Featured projects** → `featured: [ … ]`
- **Figma designs** → `figma: [ … ]` (paste a published-site URL, or a file
  link set to *Share → Anyone with the link → can view*)
- **Live GitHub grid** → pulled automatically from the GitHub API using the
  username in `github.username`

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `styles.css` | Design system (bold & creative theme) |
| `data.js`    | **Your content** — edit this |
| `main.js`    | Renders the page, fetches live repos, builds Figma embeds |

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which publishes to
GitHub Pages automatically (and cache-busts assets so updates show immediately).
