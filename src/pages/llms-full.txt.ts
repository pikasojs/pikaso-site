import { createTextResponse, getMarkdownPages } from '../markdown'

import type { APIRoute } from 'astro'

export const GET: APIRoute = async () => {
  const pages = await getMarkdownPages()

  return createTextResponse(pages.map(({ body }) => body).join('\n---\n\n'))
}
