# Contributing

This repository holds the harnessprotocol.io website: the homepage, the theme and the
deployment. The specification text is written in
[harnessprotocol/harness-protocol](https://github.com/harnessprotocol/harness-protocol) and
copied here.

## Where to send a change

| Change | Where |
|---|---|
| A new field, a behavior change, anything normative | A HEP in the spec repository. See its [CONTRIBUTING.md](https://github.com/harnessprotocol/harness-protocol/blob/main/CONTRIBUTING.md). |
| A typo or unclear sentence on a docs page | A pull request to [`website/content/docs/`](https://github.com/harnessprotocol/harness-protocol/tree/main/website/content/docs) in the spec repository. |
| A JSON Schema | A HEP in the spec repository. The schema lives in `schema/draft/`. |
| The homepage, styling, navigation, redirects, build or deploy | A pull request here. |
| A bug in harness-kit | [harnessprotocol/harness-kit](https://github.com/harnessprotocol/harness-kit/issues). |

Do not edit `docs/`, `sidebars.js` or `static/schema/` in this repository. They are written
by `scripts/sync-spec.mjs` and CI rejects a pull request where they differ from the spec.

## Making a change here

1. Fork the repository and create a branch.
2. Run `npm ci`, then `npm start`, and check your change at `localhost:3000`.
3. Run `npm run build`. It must pass; it fails on broken internal links.
4. Open a pull request that says what changed and why. Add a screenshot for a visual change.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/), for
example `fix: correct footer link`.

## Security

Never put a token, key or other secret in a commit, an issue or a pull request. Report
vulnerabilities privately as described in [SECURITY.md](SECURITY.md).

## License

Contributions are licensed under [Apache 2.0](LICENSE).
