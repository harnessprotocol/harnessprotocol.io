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
          editUrl: 'https://github.com/harnessprotocol/harnessprotocol.io/tree/main/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/harnessprotocol/harnessprotocol.io/tree/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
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
              { label: 'Overview', to: '/docs/intro' },
              { label: 'Profile Schema', to: '/docs/protocol/profile-schema' },
              { label: 'Security', to: '/docs/security/threat-model' },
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
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/harnessprotocol/harness-protocol',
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
        theme: require('prism-react-renderer').themes.github,
        darkTheme: require('prism-react-renderer').themes.dracula,
        additionalLanguages: ['bash', 'json', 'yaml'],
      },
    }),
};

module.exports = config;
