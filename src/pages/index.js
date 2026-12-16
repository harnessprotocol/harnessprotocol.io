import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {Highlight} from 'prism-react-renderer';
import codeThemes from '../prismThemes';

const harnessExample = `$schema: https://harnessprotocol.io/schema/v1/harness.schema.json
version: "1"

metadata:
  name: my-project
  description: Shared agent setup for this repository.

instructions:
  operational: Run the project tests before proposing changes.

mcp-servers:
  filesystem:
    transport: stdio
    command: npx
    args: ["-y", "@modelcontextprotocol/server-filesystem", "."]

permissions:
  tools:
    deny: ["mcp__*__delete_*"]`;

const steps = [
  {
    title: 'Validate',
    command: 'npx @harnessprotocol/cli@0.19.0 validate harness.yaml',
    description: 'Checks the v1 schema, names and environment declarations.',
  },
  {
    title: 'Preview',
    command: 'npx @harnessprotocol/cli@0.19.0 compile harness.yaml --target claude-code --dry-run',
    description:
      'Preview the Claude Code files. Substitute your tool in both commands and review any skipped settings.',
  },
  {
    title: 'Compile',
    command: 'npx @harnessprotocol/cli@0.19.0 compile harness.yaml --target claude-code',
    description: 'Writes the files. Inspect CLAUDE.md, .mcp.json and .claude/settings.json before using them.',
  },
];

const layers = [
  {
    name: 'Schema',
    version: 'v1',
    status: 'Stable',
    description:
      'The harness.yaml format, its validation and security rules, and the plugin manifest.',
    to: '/docs/specification',
    current: true,
  },
  {
    name: 'Exchange',
    version: 'v2',
    status: 'Accepted',
    description:
      'Send a fragment to another person as a signed offer they preview before applying.',
    to: '/docs/specification/exchange',
    current: true,
  },
  {
    name: 'Registry',
    version: 'v2',
    status: 'In review',
    description: 'Hosted search, integrity hashes and a transparency log.',
    to: '/docs/specification/registry',
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16">
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
    </svg>
  );
}

function CodeArtifact() {
  const [copyState, setCopyState] = useState('idle');
  const resetTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyExample() {
    try {
      await navigator.clipboard.writeText(harnessExample);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }

    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState('idle'), 3000);
  }

  return (
    <div className="home-artifact" role="group" aria-label="Example harness.yaml file">
      <div className="home-artifact__bar">
        <span className="home-artifact__filename">harness.yaml</span>
        <button
          className="home-artifact__copy"
          type="button"
          aria-live="polite"
          onClick={copyExample}>
          {copyState === 'copied'
            ? 'Copied'
            : copyState === 'error'
              ? 'Try again'
              : 'Copy'}
        </button>
      </div>
      <Highlight code={harnessExample} language="yaml" theme={codeThemes.dark}>
        {({tokens, getTokenProps}) => (
          <pre className="home-artifact__code">
            <code>
              {tokens.map((line, i) => (
                <React.Fragment key={i}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({token})} />
                  ))}
                  {'\n'}
                </React.Fragment>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
      <div className="home-artifact__footer">
        <span className="home-artifact__valid">
          <span aria-hidden="true" /> Valid v1 profile
        </span>
        <Link to="/docs/specification/profile-schema">Schema reference</Link>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <header className="home-hero">
      <div className="home-shell home-hero__layout">
        <div className="home-hero__copy">
          <h1>One portable format for your coding agent setup</h1>
          <p className="home-hero__lede">
            Describe your agent’s tools, context and permissions once in{' '}
            <code>harness.yaml</code>. harness-kit, the reference implementation,
            turns it into config for Claude Code, GitHub Copilot, Codex and
            other tools.
          </p>
          <div className="home-actions">
            <Link
              className="home-button home-button--primary"
              to="/docs/getting-started/quickstart">
              Write your first harness.yaml
              <ArrowIcon />
            </Link>
            <Link className="home-button home-button--quiet" to="/docs/specification">
              Read the specification
            </Link>
          </div>
        </div>
        <CodeArtifact />
      </div>
    </header>
  );
}

function TryIt() {
  return (
    <section className="home-section">
      <div className="home-shell home-steps">
        <div className="home-section__intro">
          <h2>Try it in an empty directory</h2>
          <p>
            Save the file above as <code>harness.yaml</code> and run these with
            Node.js 24 or later. You can also check a file with any JSON Schema
            validator.
          </p>
          <p>
            <Link href="https://github.com/harnessprotocol/harness-kit">
              harness-kit on GitHub
            </Link>
          </p>
        </div>
        <ol className="home-steps__list">
          {steps.map((step) => (
            <li key={step.title} className="home-step">
              <h3>{step.title}</h3>
              <div>
                <code className="home-step__command">{step.command}</code>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ProtocolLayers() {
  return (
    <section className="home-section home-section--tinted">
      <div className="home-shell">
        <div className="home-section__intro home-section__intro--wide">
          <h2>Adopt only the layer you need</h2>
          <p>
            Schema is stable and validates locally. Exchange and Registry
            build on it without changing harness.yaml.
          </p>
        </div>
        <div className="home-layers">
          {layers.map((layer) => (
            <Link key={layer.name} className="home-layer" to={layer.to}>
              <div className="home-layer__name">
                <span>{layer.name}</span>
                <small>{layer.version}</small>
              </div>
              <p>{layer.description}</p>
              <span
                className={
                  layer.current
                    ? 'home-layer__status home-layer__status--current'
                    : 'home-layer__status'
                }>
                {layer.status}
              </span>
              <ArrowIcon />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function StartHere() {
  return (
    <section className="home-start">
      <div className="home-shell home-start__layout">
        <div>
          <h2>Start with a five-line file</h2>
          <p>Add only what your setup needs.</p>
        </div>
        <div className="home-start__links">
          <Link to="/docs/getting-started/quickstart">
            Quickstart
            <ArrowIcon />
          </Link>
          <Link to="/docs/getting-started/examples">
            Examples
            <ArrowIcon />
          </Link>
          <Link href="https://harnessprotocol.io/schema/v1/harness.schema.json">
            JSON Schema
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Portable configuration for coding agents"
      description="Harness Protocol is an open specification for portable coding-agent configuration.">
      <main className="home-main">
        <Hero />
        <TryIt />
        <ProtocolLayers />
        <StartHere />
      </main>
    </Layout>
  );
}
