import { createTextResponse, getMarkdownPages } from '../markdown'
import { site } from '../site'

import type { APIRoute } from 'astro'

export const GET: APIRoute = async () => {
  const pages = await getMarkdownPages()

  return createTextResponse(`# ${site.name}

> ${site.description}

Install it with \`${site.install}\`. It is built on Konva, written in TypeScript and has the MIT license. These pages are about version 4.

## Docs

${pages.map(({ title, url, description }) => `- [${title}](${url}): ${description}`).join('\n')}

## More

- [All pages in one file](${site.url}/llms-full.txt)
- [API reference](${site.url}/api/classes/Pikaso.html): every class, method and type
- [Source code](${site.github})
`)
}
