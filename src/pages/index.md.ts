import { createTextResponse } from '../markdown'
import { GET as getOverview } from './llms.txt'

import type { APIRoute } from 'astro'

/**
 * The home page as Markdown is the overview of llms.txt
 */
export const GET: APIRoute = async context => {
  const overview = await getOverview(context)

  return createTextResponse(await overview.text(), 'text/markdown')
}
