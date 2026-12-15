import React, {useEffect, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {Highlight, themes} from 'prism-react-renderer';

const harnessExample = `$schema: https://harnessprotocol.io/schema/v1/harness.schema.json
version: "1"

metadata:
  name: data-engineer
  description: SQL, dbt, and data pipeline workflows.

plugins:
  - name: data-lineage
    source: harnessprotocol/harness-kit

mcp-servers:
  postgres:
    transport: stdio
    command: uvx
    args: [mcp-server-postgres]`;

const principles = [
  {
    title: 'Portable by default',
    description:
      'The format belongs to you, not to a particular editor or agent runtime.',
  },
  {
    title: 'Complete enough to reproduce',
    description:
      'Plugins, skills, MCP servers, environment, instructions, and permissions travel together.',
  },
  {
    title: 'Plain text and reviewable',
    description:
      'Keep it in dotfiles, discuss it in a pull request, and validate it before it runs.',
  },
];

const layers = [
  {
    name: 'Schema',
    version: 'v1',
    status: 'Stable',
    description:
      'The harness.yaml format, JSON Schema validation, security model, and plugin manifest.',
    to: '/docs/specification',
    current: true,
  },
  {
    name: 'Exchange',
    version: 'v2',
    status: 'Accepted',
    description:
      'Signed, consent-first sharing of a fragment from one person to another.',
    to: '/docs/specification/exchange',
    current: true,
  },
  {
    name: 'Registry',
    version: 'v2',
    status: 'In review',
    description:
      'Hosted discovery, integrity hashes, and a transparency log.',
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
      <Highlight code={harnessExample} language="yaml" theme={themes.dracula}>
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
          <p className="home-status">
            <span>Open specification</span>
            <span aria-hidden="true">·</span>
            <span>Schema v1</span>
          </p>
          <h1>One portable format for your coding agent setup.</h1>
          <p className="home-hero__lede">
            Describe tools, context, and permissions once in a validated{' '}
            <code>harness.yaml</code>. Any compatible harness can read it.
          </p>
          <div className="home-actions">
            <Link className="home-button home-button--primary" to="/docs/getting-started">
              Read the specification
              <ArrowIcon />
            </Link>
            <Link
              className="home-button home-button--quiet"
              href="https://github.com/harnessprotocol/harness-protocol">
              View on GitHub
            </Link>
          </div>
        </div>
        <CodeArtifact />
      </div>
    </header>
  );
}

function Principles() {
  return (
    <section className="home-section">
      <div className="home-shell home-principles">
        <div className="home-section__intro">
          <h2>A shared contract between people and tools.</h2>
          <p>
            Harness Protocol standardizes the setup layer without prescribing
            the runtime behind it.
          </p>
        </div>
        <div className="home-principles__list">
          {principles.map((principle) => (
            <article key={principle.title} className="home-principle">
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProtocolLayers() {
  return (
    <section className="home-section home-section--tinted">
      <div className="home-shell">
        <div className="home-section__intro home-section__intro--wide">
          <h2>Adopt only the layer you need.</h2>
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
          <h2>Start with a five-line profile.</h2>
          <p>Add only what your setup actually needs.</p>
        </div>
        <div className="home-start__links">
          <Link to="/docs/getting-started/examples">
            Minimal example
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
        <Principles />
        <ProtocolLayers />
        <StartHere />
      </main>
    </Layout>
  );
}
