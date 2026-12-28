import { createTextResponse, getMarkdownPages } from '../../markdown'

import type { APIRoute } from 'astro'

import type { MarkdownPage } from '../../markdown'

export async function getStaticPaths() {
  const pages = await getMarkdownPages()

  return pages.map(page => ({ params: { slug: page.slug }, props: page }))
}

export const GET: APIRoute<MarkdownPage> = ({ props }) =>
  createTextResponse(props.body, 'text/markdown')
