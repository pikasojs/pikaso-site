import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'

import { apiGroups } from './src/api-pages'

const pages = (...slugs) => slugs.map(slug => `docs/${slug}`)

export default defineConfig({
  site: 'https://pikaso.app',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'Pikaso',
      description:
        'The documentation of Pikaso, a TypeScript library for design editors.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
      customCss: [
        './src/styles/base.css',
        './src/styles/docs.css',
        './src/styles/api.css'
      ],
      routeMiddleware: './src/route-data.ts',
      components: { Head: './src/components/Head.astro' },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/pikasojs/pikaso'
        }
      ],
      editLink: {
        baseUrl: 'https://github.com/pikasojs/pikaso-site/edit/master/'
      },
      sidebar: [
        {
          label: 'Start',
          items: [
            'docs',
            ...pages(
              'installation',
              'quick-start',
              'frameworks',
              'settings',
              'upgrade'
            )
          ]
        },
        { label: 'Build with AI', items: pages('ai', 'agents') },
        {
          label: 'On the board',
          items: pages(
            'board',
            'shapes',
            'text',
            'labels',
            'images',
            'cropping',
            'drawing',
            'groups',
            'filters'
          )
        },
        {
          label: 'Editing',
          items: pages(
            'selection',
            'layers',
            'snapping',
            'size-tag',
            'rotation',
            'zoom',
            'undo',
            'events'
          )
        },
        {
          label: 'Saving',
          items: pages('json', 'templates', 'export', 'node')
        },
        {
          label: 'Going further',
          items: pages('custom-shapes', 'custom-filters', 'utilities')
        },
        // the last group is the menu of the API, see route-data.ts
        {
          label: 'API reference',
          items: [
            'api',
            ...apiGroups.map(({ label, pages }) => ({
              label,
              items: pages.map(({ slug }) => `api/${slug}`)
            }))
          ]
        }
      ]
    })
  ]
})
