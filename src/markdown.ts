import { getCollection } from 'astro:content'

import { readExample } from './examples'
import { site } from './site'

export interface MarkdownPage {
  slug: string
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
  return source
    .replace(/^import .* from '(\.\.\/|@astrojs).*'\n/gm, '')
    .replace(
      /<Example\s+name="([^"]+)"[^>]*\/>/g,
      (_, name: string) => `\`\`\`ts\n${readExample(name).code}\n\`\`\``
    )
    .replace(/^ *<TabItem label="([^"]+)">$/gm, '$1:')
    .replace(/^ *<\/?(Tabs|TabItem)[^>]*>\n/gm, '')
    .replace(/^:::\w+\[(.+)\]$/gm, '**$1**\n')
    .replace(/^:::\n/gm, '')
    .replace(/\]\(\/docs\/([\w-]+)\/(#[\w-]+)?\)/g, `](${site.url}/docs/$1.md)`)
    .replace(/\]\(\//g, `](${site.url}/`)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * Returns the pages of the docs as Markdown
 */
export async function getMarkdownPages(): Promise<MarkdownPage[]> {
  const entries = await getCollection('docs', ({ id }) => id.startsWith('docs'))

  return entries.map(({ id, data, body = '' }) => {
    const slug = id === 'docs' ? 'index' : id.replace('docs/', '')

    return {
      slug,
      title: data.title,
      description: data.description ?? '',
      url: `${site.url}/docs/${slug}.md`,
      body: `# ${data.title}\n\n${toMarkdown(body)}\n`
    }
  })
}

export function createTextResponse(text: string, type = 'text/plain') {
  return new Response(text, {
    headers: { 'Content-Type': `${type}; charset=utf-8` }
  })
}
