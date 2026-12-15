# harnessprotocol.io

Docusaurus site for the Harness Protocol, served at https://harnessprotocol.io and
https://harnessprotocol.ai.

## Commands

```bash
npm ci            # install dependencies (Node 22)
npm start         # dev server at localhost:3000
npm run build     # production build → build/
npm run serve     # serve the production build locally
npm run sync-spec -- ../harness-protocol   # copy docs and schemas from a spec checkout
```

## Architecture

- `src/pages/index.js`, `src/css/custom.css` — homepage and theme. Written here.
- `docs/`, `sidebars.js`, `static/schema/`, `spec-ref.json` — written by
  `scripts/sync-spec.mjs` from `website/content/docs/` and `website/public/schema/` in
  harnessprotocol/harness-protocol. `spec-ref.json` records the spec commit.
- `static/_redirects`, `static/_headers` — redirects and response headers, applied by
  Cloudflare Workers static assets.
- `static/.well-known/security.txt` — security contact.
- `docusaurus.config.js` — site config (navbar, footer, edit links).
- `wrangler.jsonc` — the `harness-protocol` Worker and its two custom domains.
- `.github/workflows/` — `ci.yml` (build and spec-sync check on PRs), `deploy-site.yml`
  (deploy on push to `main`), `dependabot-auto-merge.yml`.

## Gotchas

- Never edit `docs/`, `sidebars.js` or `static/schema/` by hand. Change the spec repository,
  then run `npm run sync-spec`. The `spec-sync` CI job re-runs the sync at the commit in
  `spec-ref.json` and fails on any difference.
- The spec repository's docs are MDX written for another site generator. `sync-spec.mjs`
  converts its `Callout`, `Cards` and `Tabs` components and throws on one it does not know.
  A new component there needs a conversion here.
- Dark theme tokens sit on `html[data-theme='dark']`. The build emits a display-p3 `:root`
  copy of the light tokens, which beats a bare `[data-theme='dark']` on P3 screens.
- `onBrokenLinks: 'throw'` — the build fails on a broken internal link. When a synced page
  moves, add its old path to `static/_redirects`.
- "Edit this page" links point at the spec repository, not this one.
- `static/_headers` sets a Content-Security-Policy. A new external script, font or image
  host must be added there or the browser blocks it. `docusaurus serve` does not apply
  `_headers` or `_redirects`; test them with `npx wrangler dev`.
- Schema `$id` URLs (`/schema/v1/...`, `/schema/v2/...`) are public and permanent. Never
  move or rename files under `static/schema/`.
- A merge pushed with `GITHUB_TOKEN` does not trigger the deploy; the Dependabot workflow
  dispatches it explicitly.
- Workflow actions are pinned to commit SHAs. Dependabot updates them.
