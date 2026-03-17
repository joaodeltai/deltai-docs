// @ts-check
const { themes: prismThemes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'deltAI Docs',
  tagline: 'Documentação do sistema de agentes deltAI',
  favicon: 'img/favicon.ico',
  url: 'https://missioncontrol.deltai.com.br',
  baseUrl: '/docs/',
  organizationName: 'quintanafn',
  projectName: 'docs-deltai',
  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },
  markdown: {
    mermaid: true,
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['pt'],
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
      },
    ],
  ],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/quintanafn/docs-deltai/tree/main/',
        },
        blog: {
          showReadingTime: true,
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
        defaultMode: 'dark',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'deltAI Docs',
        logo: {
          alt: 'deltAI Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
          { to: '/blog', label: 'Blog', position: 'left' },
          {
            href: 'https://github.com/quintanafn/mission-control',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              { label: 'Introdução', to: '/docs/intro' },
              { label: 'Agentes', to: '/docs/agentes/overview' },
              { label: 'Mission Control', to: '/docs/mission-control/overview' },
            ],
          },
          {
            title: 'Sistema',
            items: [
              { label: 'Playbooks', to: '/docs/playbooks/newsletter' },
              { label: 'Skills', to: '/docs/skills/supabase' },
              { label: 'API', to: '/docs/api/supabase-schema' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} deltAI. Documentação do sistema.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

module.exports = config;
