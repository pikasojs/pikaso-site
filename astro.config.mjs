import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'

const pages = (...slugs) => slugs.map(slug => `docs/${slug}`)

export default defineConfig({
  site: 'https://pikaso.app',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  redirects: { '/api': '/api/classes/Pikaso.html' },
  integrations: [
    starlight({
      title: 'Pikaso',
      description:
        'The documentation of Pikaso, a TypeScript library for design editors.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/base.css', './src/styles/docs.css'],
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
          items: [
            ...pages('custom-shapes', 'custom-filters', 'utilities'),
            { label: 'API reference', link: '/api/' }
          ]
        }
      ]
    })
  ]
})
