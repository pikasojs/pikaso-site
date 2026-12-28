// Checks the built site: its links, what search engines read, the old
// addresses, and every live board. Run it after `npm run build`
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { glob, readFile } from 'node:fs/promises'

import { preview as startPreview } from 'astro'
import { chromium } from 'playwright'

import { oldRoutes } from '../src/redirects.ts'
import { checkExamples } from './check-examples.mjs'
import { checkFeatures } from './check-features.mjs'
import { checkHome } from './check-home.mjs'

const origin = 'https://pikaso.app'
const problems = []
const pages = new Map()

for await (const file of glob('dist/**/*.html')) {
  pages.set(file, await readFile(file, 'utf8'))
}

const getFile = path =>
  `dist${decodeURI(path)}${path.endsWith('/') ? 'index.html' : ''}`

const { skills } = JSON.parse(
  await readFile('dist/.well-known/agent-skills/index.json', 'utf8')
)

for (const { name, url, digest } of skills) {
  const hash = createHash('sha256').update(await readFile(getFile(url)))

  if (digest !== `sha256:${hash.digest('hex')}`) {
    problems.push(`the skill ${name} has the wrong digest`)
  }
}

for (const [file, html] of pages) {
  const report = text => problems.push(`${file}: ${text}`)
  const page = file.replace(/^dist/, '').replace(/index\.html$/, '')

  for (const [, link] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = new URL(link.replaceAll('&amp;', '&'), origin + page)

    // the page for wrong addresses has no address of its own
    if (url.origin !== origin || url.pathname === '/404/') {
      continue
    }

    const target = getFile(url.pathname)

    if (!existsSync(target)) {
      report(`the link ${link} goes nowhere`)
    } else if (url.hash && pages.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1))

      if (!pages.get(target).includes(`id="${id}"`)) {
        report(`the link ${link} has no such heading`)
      }
    }
  }

  if (file.startsWith('dist/api/') && html.includes('[[')) {
    report('it has a link that the API script does not know')
  }

  // an old address only forwards
  if (file.endsWith('404.html') || html.includes('http-equiv="refresh"')) {
    continue
  }

  const read = pattern => html.match(pattern)?.[1]
  const image = read(/property="og:image" content="([^"]+)"/)
  const description = read(/name="description" content="([^"]+)"/)

  if (!read(/<title>([^<]+)/)) {
    report('no title')
  }

  if (!description || description.length > 170) {
    report(`the description has ${description?.length ?? 0} letters`)
  }

  if (read(/rel="canonical" href="([^"]+)"/) !== origin + page) {
    report('the canonical address is wrong')
  }

  if (!image || !existsSync(getFile(new URL(image).pathname))) {
    report(`the picture ${image} does not exist`)
  }

  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) {
    report('it needs one h1')
  }

  for (const [, json] of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
  )) {
    JSON.parse(json)
  }
}

for (const target of Object.values(oldRoutes)) {
  if (!existsSync(getFile(target))) {
    problems.push(`an old address forwards to ${target}, which does not exist`)
  }
}

const preview = await startPreview({
  logLevel: 'error',
  server: { port: 4329 }
})
const server = `http://localhost:${preview.port}`
const browser = await chromium.launch()

try {
  const context = await browser.newContext()
  const page = await context.newPage()

  page.on('pageerror', error =>
    problems.push(`${page.url()}: ${error.message}`)
  )

  for (const [route, target] of Object.entries(oldRoutes)) {
    await page.goto('about:blank')
    await page.goto(`${server}/#${route}`)
    await page
      .waitForURL(server + target, { timeout: 5000 })
      .catch(() => problems.push(`#${route} does not forward to ${target}`))
  }

  problems.push(...(await checkHome(page, server)))
  problems.push(...(await checkFeatures(page, server)))

  const withBoards = [...pages].filter(([, html]) =>
    /<div[^>]*data-board/.test(html)
  )

  for (const [file] of withBoards) {
    await page.goto(server + file.replace(/^dist|index\.html$/g, ''))

    for (const board of await page.locator('[data-board]').all()) {
      await board.scrollIntoViewIfNeeded()
      await page
        .waitForFunction(
          element => element.hasAttribute('data-ready'),
          await board.elementHandle(),
          { timeout: 10000 }
        )
        .catch(() => problems.push(`${file}: a board does not start`))
    }

    problems.push(
      ...(await checkExamples(page)).map(problem => `${file}: ${problem}`)
    )
  }

  console.log(`${pages.size} pages, ${withBoards.length} with live boards`)
} finally {
  await browser.close()
  await preview.stop()
}

if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exitCode = 1
} else {
  console.log('Everything works')
}
