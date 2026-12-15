// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Harness Protocol',
  tagline: 'An open specification for portable AI coding harnesses.',
  favicon: 'img/favicon.svg',

  url: 'https://harnessprotocol.io',
  baseUrl: '/',

  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
  ],

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&display=swap',
  ],

  organizationName: 'harnessprotocol',
  projectName: 'harnessprotocol.io',

  onBrokenLinks: 'throw',

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({
        hashed: true,
        indexBlog: false,
      }),
    ],
  ],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // docs/ is copied from the spec repository by scripts/sync-spec.mjs,
          // so "Edit this page" goes to the source file there.
          editUrl: ({docPath}) =>
            `https://github.com/harnessprotocol/harness-protocol/edit/main/website/content/docs/${docPath}`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.png',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Harness Protocol',
        logo: {
          alt: 'Harness Protocol',
          src: 'img/logo-mark-light.svg',
          srcDark: 'img/logo-mark-dark.svg',
          height: 28,
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Documentation',
          },
          {
            href: 'https://harnessprotocol.io/schema/v1/harness.schema.json',
            label: 'Schema',
            position: 'left',
          },
          {
            href: 'https://github.com/harnessprotocol/harness-protocol',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Spec',
            items: [
              { label: 'Quickstart', to: '/docs/getting-started/quickstart' },
              { label: 'Overview', to: '/docs/getting-started' },
              { label: 'Profile Schema', to: '/docs/specification/profile-schema' },
              { label: 'Security', to: '/docs/security' },
            ],
          },
          {
            title: 'Schema',
            items: [
              {
                label: 'harness.schema.json',
                href: 'https://harnessprotocol.io/schema/v1/harness.schema.json',
              },
              {
                label: 'plugin.schema.json',
                href: 'https://harnessprotocol.io/schema/v1/plugin.schema.json',
              },
              {
                label: 'exchange.schema.json',
                href: 'https://harnessprotocol.io/schema/v2/exchange.schema.json',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'Specification on GitHub',
                href: 'https://github.com/harnessprotocol/harness-protocol',
              },
              {
                label: 'Changelog',
                href: 'https://github.com/harnessprotocol/harness-protocol/blob/main/CHANGELOG.md',
              },
              {
                label: 'Website source',
                href: 'https://github.com/harnessprotocol/harnessprotocol.io',
              },
              {
                label: 'harness-kit',
                href: 'https://harnesskit.ai',
              },
            ],
          },
          {
            title: 'Contact',
            items: [
              {
                label: 'contact@harnessprotocol.io',
                href: 'mailto:contact@harnessprotocol.io',
              },
              {
                label: 'security@harnessprotocol.io',
                href: 'mailto:security@harnessprotocol.io',
              },
            ],
          },
        ],
        copyright: `Harness Protocol contributors · Apache 2.0 · ${new Date().getFullYear()}`,
      },
      prism: {
        theme: require('./src/prismThemes').light,
        darkTheme: require('./src/prismThemes').dark,
        additionalLanguages: ['bash', 'json', 'yaml'],
      },
    }),
};

module.exports = config;
