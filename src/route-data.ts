import { defineRouteMiddleware } from '@astrojs/starlight/route-data'

/**
 * Gives the guides and the API reference their own menu, with a link to the
 * other one
 */
export const onRequest = defineRouteMiddleware(({ locals }) => {
  const { id, sidebar } = locals.starlightRoute
  const guides = sidebar.slice(0, -1)
  const api = sidebar.at(-1)

  if (api?.type !== 'group' || api.entries[0].type !== 'link') {
    throw new Error('The last group of the menu has to be the API reference')
  }

  const [overview, ...groups] = api.entries

  locals.starlightRoute.sidebar =
    id === 'api' || id.startsWith('api/')
      ? [
          { ...overview, label: 'Guides', href: '/docs/', isCurrent: false },
          overview,
          ...groups
        ]
      : [...guides, overview]
})
