import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'A comprehensive 13-week curriculum for mastering humanoid robotics from ROS 2 to Vision-Language-Action systems',
  favicon: 'img/favicon.ico',

  url: 'https://your-domain.github.io',
  baseUrl: '/',

  organizationName: 'your-github-org',
  projectName: 'physical-ai-humanoid-robotics',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ur'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
      },
      ur: {
        label: 'اردو',
        direction: 'rtl',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/your-github-org/physical-ai-humanoid-robotics/tree/main/',
          routeBasePath: '/',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        gtag: {
          trackingID: 'G-XXXXXXXXXX',
          anonymizeIP: true,
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.jpg',
    navbar: {
      title: 'Physical AI & Humanoid Robotics',
      logo: {
        alt: 'Physical AI Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'curriculumSidebar',
          position: 'left',
          label: 'Curriculum',
        },
        {
          type: 'docSidebar',
          sidebarId: 'exercisesSidebar',
          position: 'left',
          label: 'Exercises',
        },
        {
          type: 'docSidebar',
          sidebarId: 'referenceSidebar',
          position: 'left',
          label: 'Reference',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: 'https://github.com/your-github-org/physical-ai-humanoid-robotics',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learning Path',
          items: [
            {
              label: 'Week 1-2: ROS 2 Fundamentals',
              to: '/week-01-ros2-fundamentals',
            },
            {
              label: 'Week 3-4: Digital Twin',
              to: '/week-03-digital-twin',
            },
            {
              label: 'Week 5-6: NVIDIA Isaac Sim',
              to: '/week-05-isaac-sim',
            },
            {
              label: 'Week 7-8: Perception Systems',
              to: '/week-07-perception',
            },
            {
              label: 'Week 9-10: Navigation & Manipulation',
              to: '/week-09-navigation',
            },
            {
              label: 'Week 11-12: VLA Models',
              to: '/week-11-vla',
            },
            {
              label: 'Week 13: Capstone Project',
              to: '/week-13-capstone',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'Exercises',
              to: '/exercises',
            },
            {
              label: 'Simulation Environments',
              to: '/simulations',
            },
            {
              label: 'API Reference',
              to: '/reference',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub Discussions',
              href: 'https://github.com/your-github-org/physical-ai-humanoid-robotics/discussions',
            },
            {
              label: 'Discord',
              href: 'https://discord.gg/your-invite',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Physical AI & Humanoid Robotics. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'bash', 'yaml', 'json', 'cpp', 'cmake', 'xml'],
    },
    algolia: {
      appId: 'YOUR_APP_ID',
      apiKey: 'YOUR_SEARCH_API_KEY',
      indexName: 'physical-ai-humanoid-robotics',
      contextualSearch: true,
      searchParameters: {},
      searchPagePath: 'search',
    },
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
  } satisfies Preset.ThemeConfig,

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
};

export default config;
