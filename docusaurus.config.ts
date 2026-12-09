import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {links as footerLinks} from './footer_links';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Informatica',
  tagline: 'Desarrolla sobre las Tecnologías de la Información',
  favicon: 'img/favicon.ico',

  markdown: {
    mermaid: true,
    hooks: {
      // Downgrade to warnings so your staging preview or local build won't fail
      onBrokenMarkdownImages: 'warn', 
    },
    remarkRehypeOptions: {
      footnoteLabel: 'Notas al pie',
      footnoteBackLabel: 'Volver a referencia',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  themeConfig: {
    mermaid: {
      theme: 'default',
      fontSize: 18,
    }
  },
  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // GitHub pages deployment config.
  url: 'https://paranedagarcia.github.io',
  organizationName: 'paranedagarcia', // Usually your GitHub org/user name.
  projectName: 'informatica', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  baseUrl: '/informatica/',
  trailingSlash: false,
  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  scripts: [
    {
      src: 'https://patricioaraneda.cl/public/css/docusaurus/footer_links.ts',
      async: true,
      type: 'module',
    }
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },

        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-3V2QKLCVQR',
          anonymizeIP: true,
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    metadata: [
        {name: 'description', content: 'Manual de Ingeniería Informática. '},
        {name: 'keywords', content: 'ingeniería informática, manual, análisis de datos, consultas sql, bases de datos, extracción de datos, transformación de datos, ejercicios sql'},
        {name: 'author', content: 'Patricio Araneda'},
        {property: 'og:type', content: 'website' },
        {property: 'og:image', content: 'https://patricioaraneda.cl/informatica/img/it-manual.jpg' },
      ],
    image: 'img/it-manual.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Informatica',
      logo: {
        alt: 'Informatica',
        src: 'img/ODC-isotipo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Manual',
        },
        
        {
          href: 'https://github.com/paranedagarcia/informatica',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: footerLinks,
      copyright: `Copyright © ${new Date().getFullYear()} Patricio Araneda G. | Manual de Informática, Built with <a href="https://docusaurus.io/">Docusaurus</a>. <br />`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
  stylesheets: [
    {
      href: 'https://cdn.jsdelivr.net/npm/katex@0.13.24/dist/katex.min.css',
      type: 'text/css',
      integrity:
        'sha384-odtC+0UGzzFL/6PNoE8rX/SPcQDXBJ+uRepguP4QkPCm2LBxH3FA3y+fKSiJ+AmM',
      crossorigin: 'anonymous',
    },
  ],
};

export default config;
