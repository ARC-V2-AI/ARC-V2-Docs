// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const docsBase = '/ARC-V2-Docs';

export default defineConfig({
  site: 'https://arc-v2-ai.github.io',
  base: docsBase,

  integrations: [
    starlight({
      title: 'ARC V2 Documentation',
      description: 'Practical setup, configuration, operations and API references for ARC V2.',
      logo: {
        src: './src/assets/arc-mark.svg',
        alt: 'ARC V2',
      },
      // Starlight applies Astro's configured `base` to public asset URLs.
      favicon: '/favicon.svg',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/ARC-V2-AI',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/ARC-V2-AI/ARC-V2-Docs/edit/main/',
      },
      sidebar: [
        {
          label: 'Start',
          items: [{ slug: 'getting-started' }],
        },
        {
          label: 'Understand',
          items: [{ slug: 'architecture' }],
        },
        {
          label: 'Configure',
          items: [{ slug: 'configuration/environment-variables' }],
        },
        {
          label: 'Build',
          items: [{ slug: 'guides/building-a-service' }, { slug: 'development' }],
        },
        {
          label: 'Operate',
          items: [{ slug: 'operation' }],
        },
        {
          label: 'Reference',
          items: [{ autogenerate: { directory: 'reference' } }],
        },
      ],
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
      lastUpdated: true,
      customCss: ['./src/styles/arc-theme.css'],
      expressiveCode: {
        styleOverrides: {
          borderRadius: '3px',
        },
      },
    }),
  ],
});
