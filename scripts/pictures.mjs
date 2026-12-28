// Draws the pictures of the designs and the cards for shared links with
// Pikaso. It needs the dev server: npm run dev
import { mkdir, readdir, readFile } from 'node:fs/promises'

import { chromium } from 'playwright'
import sharp from 'sharp'

const docs = 'src/content/docs/docs'
const url = process.env.SITE ?? 'http://localhost:4321'
const browser = await chromium.launch()
const page = await browser.newPage()

await page.goto(`${url}/404`)
await page.addStyleTag({ url: '/src/styles/base.css' }).catch(() => {})

const pictures = await page.evaluate(async () => {
  const { designs } = await import('/src/designs/index.ts')
  const { createPrinter } = await import('/src/scripts/printer.ts')
  const list = []

  for (const { id } of designs) {
    const print = await createPrinter(id, 2)

    list.push({ name: id, source: await print() })
  }

  return list
})

// the previews of the filters on the home page
const previews = await page.evaluate(async () => {
  const { filters } = await import('/src/filters.ts')
  const { createBoard } = await import('/src/scripts/board.ts')
  const element = document.createElement('div')

  element.style.cssText = 'position:relative;width:750px;height:600px'
  document.body.append(element)

  const editor = createBoard(element, { width: 750, height: 600 })
  const { image } = editor.board.background
  const list = []

  await editor.loadFromUrl('/images/dog.webp', { size: 'cover' })

  for (const { id, range, create } of filters) {
    const filter = create?.(range?.value ?? 1)

    if (filter) {
      image.addFilter(filter)
    }

    list.push({ id, source: editor.export.toImage() })

    if (filter) {
      image.removeFilter(filter)
    }
  }

  return list
})

const read = source => sharp(Buffer.from(source.split(',')[1], 'base64'))

// the cards show one of these pictures, so they are saved first
await mkdir('public/designs', { recursive: true })
await mkdir('public/filters', { recursive: true })
await mkdir('public/og/docs', { recursive: true })

for (const { name, source } of pictures) {
  const picture = read(source).webp({ quality: 80 })

  await picture.toFile(`public/designs/${name}.webp`)

  await picture.resize(240).toFile(`public/designs/${name}-small.webp`)
}

for (const { id, source } of previews) {
  await read(source)
    .resize(300)
    .webp({ quality: 74 })
    .toFile(`public/filters/${id}.webp`)
}

const titles = {
  index: 'Put a design editor in your app',
  api: 'API reference'
}

for (const file of await readdir(docs)) {
  const [, title] = (await readFile(`${docs}/${file}`, 'utf8')).match(
    /^title: (.+)$/m
  )

  titles[`docs/${file.replace('.mdx', '')}`] = title
}

const cards = await page.evaluate(async titles => {
  const { printCards } = await import('/src/scripts/cards.ts')

  return printCards(titles)
}, Object.values(titles))

await browser.close()

for (const [index, name] of Object.keys(titles).entries()) {
  await read(cards[index])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${name}.jpg`)
}

console.log(`Drew ${pictures.length} pictures and ${cards.length} cards`)
