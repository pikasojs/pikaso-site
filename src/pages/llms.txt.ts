import { createTextResponse, getMarkdownPages } from '../markdown'
import { site } from '../site'

import type { APIRoute } from 'astro'

export const GET: APIRoute = async () => {
  const pages = await getMarkdownPages()
  const createList = (section: string) =>
    pages
      .filter(({ path }) => path.startsWith(section))
      .map(
        ({ title, url, description }) => `- [${title}](${url}): ${description}`
      )
      .join('\n')

  return createTextResponse(`# ${site.name}

> ${site.description}

Install it with \`${site.install}\`. It is built on Konva, written in TypeScript and has the MIT license. These pages are about version 4.

Coding agents can install a skill for it with \`${site.skill}\`, or read the same text in [For agents](${site.url}/docs/agents.md).

## Docs

${createList('docs/')}

## API reference

${createList('api/')}

## More

- [All pages in one file](${site.url}/llms-full.txt)
- [Source code](${site.github})
`)
}
