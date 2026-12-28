// Checks the built site: its links, what search engines read, the old
// addresses, and every live board. Run it after `npm run build`
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { glob, readFile } from 'node:fs/promises'

import { chromium } from 'playwright'

import { oldRoutes } from '../src/redirects.ts'
import { checkHome } from './check-home.mjs'

const origin = 'https://pikaso.app'
const server = 'http://localhost:4329'
const problems = []
const pages = new Map()

for await (const file of glob('dist/**/*.html')) {
  if (!file.startsWith('dist/api/')) {
    pages.set(file, await readFile(file, 'utf8'))
  }
}

const getFile = path =>
  `dist${decodeURI(path)}${path.endsWith('/') ? 'index.html' : ''}`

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

  if (file.endsWith('404.html')) {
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

const preview = spawn(
  'node_modules/.bin/astro',
  ['preview', '--port', new URL(server).port],
  { stdio: 'ignore' }
)
const browser = await chromium.launch()

try {
  for (let attempt = 0; attempt < 50; attempt++) {
    if (await fetch(server).catch(() => null)) {
      break
    }

    await new Promise(resolve => setTimeout(resolve, 200))
  }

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

    for (const button of await page.locator('button[data-action]').all()) {
      await button.click()
      await page.waitForTimeout(100)
    }
  }

  console.log(`${pages.size} pages, ${withBoards.length} with live boards`)
} finally {
  await browser.close()
  preview.kill()
}

if (problems.length > 0) {
  console.error(problems.join('\n'))
  process.exitCode = 1
} else {
  console.log('Everything works')
}
