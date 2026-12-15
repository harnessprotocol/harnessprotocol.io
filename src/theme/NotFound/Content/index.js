import React from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';

export default function NotFoundContent() {
  return (
    <main className="container margin-vert--xl">
      <div className="row">
        <div className="col col--6 col--offset-3">
          <Heading as="h1">Page not found</Heading>
          <p>Nothing is published at this address. Try one of these:</p>
          <ul>
            <li>
              <Link to="/docs/getting-started/quickstart">Quickstart</Link>
            </li>
            <li>
              <Link to="/docs/getting-started">What the protocol is</Link>
            </li>
            <li>
              <Link to="/docs/specification/profile-schema">
                Every field in harness.yaml
              </Link>
            </li>
            <li>
              <Link to="/docs/getting-started/examples">Example profiles</Link>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
