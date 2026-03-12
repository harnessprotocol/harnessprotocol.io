# harnessprotocol.io

Docusaurus website for the Harness Protocol specification, hosted at https://harnessprotocol.io.

## Commands

```bash
npm install       # install dependencies
npm start         # dev server at localhost:3000
npm run build     # production build → build/
npm run serve     # serve production build locally
```

## Architecture

- `docs/` — spec documentation (mirrors structure from harness-protocol spec repo)
- `blog/` — announcements
- `src/` — React pages and CSS
- `static/` — static assets (logo, schema JSON, favicon)
- `coming-soon/` — static HTML for pre-launch landing page
- `docusaurus.config.js` — site config (url, editUrl, navbar, footer)
- `sidebars.js` — sidebar structure

## Gotchas

- Schema files in `static/schema/v1/` are manually synced from `harness-protocol/schema/draft/`. Update both when schema changes.
- `onBrokenLinks: 'throw'` — build fails on broken internal links.
- The CI workflow deploys `coming-soon/` in coming-soon mode and `build/` in full site mode. See `.github/workflows/deploy-site.yml` comments to switch.
- Navbar GitHub link points to `harnessprotocol/harness-protocol` (the spec repo), not this repo — intentional.
