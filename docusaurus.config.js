// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Knowledge Base',
  tagline: 'Shared knowledge and documentation',
  favicon: 'img/favicon.ico',

  url: 'https://your-domain.vercel.app',
  baseUrl: '/',

  organizationName: 'thuan2172001',
  projectName: 'knowledge-base',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/thuan2172001/knowledge-base/tree/main/',
          routeBasePath: '/',
          path: './docs/content',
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
      navbar: {
        title: 'Knowledge Base',
        logo: {
          alt: 'Knowledge Base',
          src: 'img/favicon.ico',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docs',
            position: 'left',
            label: 'Topics',
          },
          {
            href: 'https://github.com/thuan2172001/knowledge-base',
            label: 'GitHub',
            position: 'right',
            className: 'navbar__item--github',
          },
        ],
        hideOnScroll: false,
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Content',
            items: [
              {
                label: 'All Topics',
                to: '/',
              },
              {
                label: 'Documentation',
                href: '#',
              },
              {
                label: 'Guides',
                href: '#',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/thuan2172001/knowledge-base',
              },
              {
                label: 'Issues',
                href: 'https://github.com/thuan2172001/knowledge-base/issues',
              },
              {
                label: 'Discussions',
                href: 'https://github.com/thuan2172001/knowledge-base/discussions',
              },
            ],
          },
          {
            title: 'Resources',
            items: [
              {
                label: 'Blog',
                href: '#',
              },
              {
                label: 'FAQ',
                href: '#',
              },
              {
                label: 'Contact',
                href: '#',
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} Knowledge Base. Built with Docusaurus & React. All rights reserved.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['solidity', 'rust', 'python', 'bash'],
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),
};

export default config;
