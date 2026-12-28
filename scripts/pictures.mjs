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
  const { designs, tour } = await import('/src/designs/index.ts')
  const { createPrinter } = await import('/src/scripts/tour.ts')
  const list = []

  for (const { id } of designs) {
    const print = await createPrinter(id, 2)

    list.push({ name: id, source: await print() })
  }

  const print = await createPrinter('gig')

  for (const [index, row] of tour.entries()) {
    list.push({ name: `tour-${index + 1}`, source: await print(row) })
  }

  return list
})

const titles = { index: 'Put a design editor in your app' }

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

const read = source => sharp(Buffer.from(source.split(',')[1], 'base64'))

await mkdir('public/designs', { recursive: true })
await mkdir('public/og/docs', { recursive: true })

for (const { name, source } of pictures) {
  const picture = read(source).webp({ quality: 80 })

  await picture.toFile(`public/designs/${name}.webp`)

  if (!name.startsWith('tour-')) {
    await picture.resize(240).toFile(`public/designs/${name}-small.webp`)
  }
}

for (const [index, name] of Object.keys(titles).entries()) {
  await read(cards[index])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`public/og/${name}.jpg`)
}

console.log(`Drew ${pictures.length} pictures and ${cards.length} cards`)
