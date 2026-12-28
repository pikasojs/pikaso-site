import { getCollection } from 'astro:content'

import { readExample } from './examples'
import { site } from './site'

export interface MarkdownPage {
  path: string
  title: string
  description: string
  url: string
  body: string
}

/**
 * Turns the source of a page into plain Markdown, with the code of the
 * examples in it
 */
function toMarkdown(source: string) {
  return (
    source
      .replace(/^import .* from '(\.\.\/|@astrojs).*'\n/gm, '')
      .replace(
        /<Example\s+name="([^"]+)"[^>]*\/>/g,
        (_, name: string) => `\`\`\`ts\n${readExample(name).code}\n\`\`\``
      )
      .replace(/^<Prompt name="\w+" \/>\n/gm, '')
      .replace(/^ *<TabItem label="([^"]+)">$/gm, '$1:')
      .replace(/^ *<\/?(Tabs|TabItem)[^>]*>\n/gm, '')
      .replace(/^:::\w+\[(.+)\]$/gm, '**$1**\n')
      .replace(/^:::\n/gm, '')
      // the tags around the text, not the ones in the code
      .replace(/(```[\s\S]*?```)|<\/?(?:span|div)[^>]*>/g, '$1')
      .replace(
        /\]\(\/((?:docs|api)\/[\w-]+)\/(#[\w-]+)?\)/g,
        `](${site.url}/$1.md)`
      )
      .replace(/\]\(\//g, `](${site.url}/`)
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  )
}

/**
 * Returns the address of a page as Markdown, without its end
 */
export const getMarkdownPath = (id: string) =>
  id.includes('/') ? id : `${id}/index`

/**
 * Returns the pages of the docs, or of the API reference, as Markdown
 */
export async function getMarkdownPages(): Promise<MarkdownPage[]> {
  const entries = await getCollection('docs', ({ id }) => id !== '404')

  return entries.map(({ id, data, body = '' }) => {
    const path = getMarkdownPath(id)

    return {
      path,
      title: data.title,
      description: data.description ?? '',
      url: `${site.url}/${path}.md`,
      body: `# ${data.title}\n\n${toMarkdown(body)}\n`
    }
  })
}

export function createTextResponse(text: string, type = 'text/plain') {
  return new Response(text, {
    headers: { 'Content-Type': `${type}; charset=utf-8` }
  })
}
