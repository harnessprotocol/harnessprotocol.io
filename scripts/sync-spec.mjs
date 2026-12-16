#!/usr/bin/env node
// Copies the spec docs and published schemas from a harness-protocol checkout
// into this site, converting the source MDX components to Docusaurus ones.
//
//   node scripts/sync-spec.mjs <path-to-harness-protocol-checkout>
//
// docs/, sidebars.js, static/schema/ and spec-ref.json are outputs of this
// script. Edit the spec repository, then run it again.

import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const spec = process.argv[2] && path.resolve(process.argv[2]);

if (!spec || !fs.existsSync(path.join(spec, 'website/content/docs'))) {
  console.error('usage: node scripts/sync-spec.mjs <path-to-harness-protocol-checkout>');
  process.exit(1);
}

const srcDocs = path.join(spec, 'website/content/docs');
const srcSchema = path.join(spec, 'website/public/schema');
const outDocs = path.join(root, 'docs');
const outSchema = path.join(root, 'static/schema');

const ADMONITION = {info: 'info', warn: 'warning', warning: 'warning', error: 'danger'};

function attr(tag, name) {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`));
  return match ? match[1] : undefined;
}

function dedent(lines) {
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const cut = indents.length ? Math.min(...indents) : 0;
  return lines.map((l) => l.slice(cut));
}

function convert(source, file) {
  const out = [];
  const lines = source.split('\n');
  let usesTabs = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (/^import .* from 'fumadocs-ui\//.test(trimmed)) continue;

    // Decorative wrapper from the source site's theme.
    if (trimmed.startsWith('<div className=')) {
      while (i < lines.length && !lines[i].includes('</div>')) i++;
      continue;
    }

    if (trimmed.startsWith('<Callout')) {
      const type = ADMONITION[attr(trimmed, 'type') ?? 'info'] ?? 'info';
      const title = attr(trimmed, 'title');
      const body = [];
      for (i++; i < lines.length && lines[i].trim() !== '</Callout>'; i++) body.push(lines[i]);
      out.push(`:::${type}${title ? `[${title}]` : ''}`, '', ...dedent(body), '', ':::');
      continue;
    }

    if (trimmed.startsWith('<Cards')) {
      for (i++; i < lines.length && lines[i].trim() !== '</Cards>'; i++) {
        const card = lines[i].trim();
        if (!card.startsWith('<Card')) continue;
        const description = attr(card, 'description');
        out.push(`- [${attr(card, 'title')}](${attr(card, 'href')})${description ? `: ${description}` : ''}`);
      }
      continue;
    }

    if (trimmed.startsWith('<Tabs')) {
      usesTabs = true;
      out.push('<Tabs>');
      for (i++; i < lines.length && lines[i].trim() !== '</Tabs>'; i++) {
        const open = lines[i].trim();
        if (!open.startsWith('<Tab ')) continue;
        const value = attr(open, 'value');
        const body = [];
        for (i++; i < lines.length && lines[i].trim() !== '</Tab>'; i++) body.push(lines[i]);
        while (body.length && !body[0].trim()) body.shift();
        while (body.length && !body.at(-1).trim()) body.pop();
        out.push(`<TabItem value="${value}" label="${value}">`, '', ...dedent(body), '', '</TabItem>');
      }
      out.push('</Tabs>');
      continue;
    }

    if (/^<\/?(Callout|Cards?|Tabs?)\b/.test(trimmed)) {
      throw new Error(`${file}:${i + 1}: unhandled component: ${trimmed}`);
    }

    out.push(line);
  }

  let text = out.join('\n');
  if (usesTabs) {
    const imports = "import Tabs from '@theme/Tabs';\nimport TabItem from '@theme/TabItem';\n";
    text = text.replace(/^(---\n[\s\S]*?\n---\n)/, `$1\n${imports}`);
  }
  // The spec tracks the next CLI. Keep the live site usable with the
  // published version until its successor has passed the registry smoke test.
  if (file === 'getting-started/quickstart.mdx') {
    const heading = '## 3. Preview, then apply';
    if (!text.includes(heading)) throw new Error('Review the CLI compatibility note before syncing');
    const [intro, development] = text.split(heading);
    text = intro + [
      '## 3. Preview with CLI 0.19.0',
      '',
      'Use an empty test directory containing only your validated `harness.yaml`. Preview the files, then write them if the preview looks right.',
      '',
      '```bash',
      'npx @harnessprotocol/cli@0.19.0 compile harness.yaml --target claude-code --dry-run',
      'npx @harnessprotocol/cli@0.19.0 compile harness.yaml --target claude-code',
      '```',
      '',
      'Inspect `CLAUDE.md`, `.mcp.json` and `.claude/settings.json` yourself. In 0.19.0, `check` verifies the instruction here but skips the server and permissions. Discard the test directory to undo this example.',
      '',
      '### Development CLI only',
      '',
      'Use the following workflow only with a build that includes the managed marker fix. Skip the rest of this step on 0.19.0. Its `apply` can write a different marker than `check` expects. The rollback below applies only to an `apply` transaction.',
    ].join('\n') + development.replaceAll('npx @harnessprotocol/cli ', 'harness-kit ');
  }
  return text;
}

function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function sidebarItems(dir) {
  const meta = JSON.parse(fs.readFileSync(path.join(srcDocs, dir, 'meta.json'), 'utf8'));
  const items = [];
  let target = items;

  for (const page of meta.pages) {
    const separator = page.match(/^---(.*)---$/);
    if (separator) {
      const group = {type: 'category', label: separator[1], collapsed: false, items: []};
      items.push(group);
      target = group.items;
      continue;
    }
    if (page === 'index') continue;

    const id = path.posix.join(dir, page);
    if (fs.existsSync(path.join(srcDocs, id, 'meta.json'))) {
      const child = JSON.parse(fs.readFileSync(path.join(srcDocs, id, 'meta.json'), 'utf8'));
      const category = {type: 'category', label: child.title, items: sidebarItems(id)};
      if (child.pages.includes('index')) category.link = {type: 'doc', id: `${id}/index`};
      target.push(category);
    } else {
      target.push(id);
    }
  }
  return items;
}

fs.rmSync(outDocs, {recursive: true, force: true});
let pages = 0;
for (const file of walk(srcDocs)) {
  if (!file.endsWith('.mdx')) continue;
  const rel = path.relative(srcDocs, file);
  const dest = path.join(outDocs, rel);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.writeFileSync(dest, convert(fs.readFileSync(file, 'utf8'), rel));
  pages++;
}

const sidebars = {docs: ['index', ...sidebarItems('')]};
fs.writeFileSync(
  path.join(root, 'sidebars.js'),
  `// Written by scripts/sync-spec.mjs from the spec repository's meta.json files.\n` +
    `/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */\n` +
    `module.exports = ${JSON.stringify(sidebars, null, 2)};\n`,
);

fs.rmSync(outSchema, {recursive: true, force: true});
fs.cpSync(srcSchema, outSchema, {recursive: true});

let commit = process.env.SPEC_COMMIT;
if (!commit) {
  try {
    commit = execFileSync('git', ['-C', spec, 'rev-parse', 'HEAD'], {encoding: 'utf8'}).trim();
  } catch {
    commit = 'unknown';
  }
}
fs.writeFileSync(
  path.join(root, 'spec-ref.json'),
  `${JSON.stringify({repository: 'harnessprotocol/harness-protocol', commit}, null, 2)}\n`,
);

console.log(`Synced ${pages} pages and ${walk(outSchema).length} schema files from ${commit}.`);
