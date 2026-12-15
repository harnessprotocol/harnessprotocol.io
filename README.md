<p align="center">
  <a href="https://harnessprotocol.io">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="static/img/logo-wordmark.svg">
      <img src="static/img/logo-wordmark-light.svg" alt="Harness Protocol" width="420">
    </picture>
  </a>
</p>

<p align="center">
  The website and documentation for the Harness Protocol, served at
  <a href="https://harnessprotocol.io">harnessprotocol.io</a>.
</p>

<p align="center">
  <a href="https://github.com/harnessprotocol/harnessprotocol.io/actions/workflows/deploy-site.yml"><img src="https://github.com/harnessprotocol/harnessprotocol.io/actions/workflows/deploy-site.yml/badge.svg" alt="Deploy status"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="Apache 2.0 license"></a>
</p>

---

The Harness Protocol is an open specification for portable coding-agent configuration. One
validated `harness.yaml` describes an agent's plugins, skills, MCP servers, environment,
instructions, permissions and policy.

```yaml
$schema: https://harnessprotocol.io/schema/v1/harness.schema.json
version: "1"
metadata:
  name: my-harness
  description: A minimal valid profile.
```

## Where things live

| You want to | Go to |
|---|---|
| Try the protocol | [Quickstart](https://harnessprotocol.io/docs/getting-started/quickstart) |
| Read the specification | [harnessprotocol.io/docs](https://harnessprotocol.io/docs/) |
| Propose a change to the protocol | [harnessprotocol/harness-protocol](https://github.com/harnessprotocol/harness-protocol) |
| Fix wording on a docs page | [harness-protocol `website/content/docs/`](https://github.com/harnessprotocol/harness-protocol/tree/main/website/content/docs) |
| Change the homepage, theme or deployment | This repository |
| Use the reference implementation | [harnessprotocol/harness-kit](https://github.com/harnessprotocol/harness-kit) |
| Report a security issue | [SECURITY.md](SECURITY.md) |

## What is in this repository

```
src/pages/index.js    homepage
src/css/custom.css    theme
docs/                 specification pages, copied from the spec repository
static/schema/        published JSON Schemas, copied from the spec repository
static/               logos, redirects, response headers, security.txt
scripts/sync-spec.mjs copies docs and schemas from a spec checkout
docusaurus.config.js  site configuration
wrangler.jsonc        Cloudflare Worker that serves the built site
```

`docs/`, `sidebars.js`, `static/schema/` and `spec-ref.json` are written by
`scripts/sync-spec.mjs`. Edits to them here are overwritten on the next sync, and CI fails
if they differ from the spec commit recorded in `spec-ref.json`.

## Run it locally

Needs Node.js 22.

```bash
npm ci
```

```bash
npm start
```

```bash
npm run build
```

`npm start` serves the site at `localhost:3000`. `npm run build` fails on a broken internal
link.

## Pull in a new version of the specification

```bash
git clone https://github.com/harnessprotocol/harness-protocol ../harness-protocol
```

```bash
npm run sync-spec -- ../harness-protocol
```

Commit the result. The spec commit it came from is recorded in `spec-ref.json`.

## Deployment

A push to `main` builds the site and deploys it to Cloudflare Workers as static assets.
Pull requests are built but not deployed.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). This project follows a
[code of conduct](CODE_OF_CONDUCT.md).

## License

[Apache 2.0](LICENSE)
