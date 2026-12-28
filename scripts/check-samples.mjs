// Checks the types of all TypeScript samples in the docs
import { execFileSync } from 'node:child_process'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'

const docs = 'src/content/docs/docs'
const output = 'node_modules/.samples'

// the shapes and the design that the samples take for granted
const globals = `
import type Editor from 'pikaso'
import type * as pikaso from 'pikaso'

declare global {
  const editor: Editor
  const shape: pikaso.ShapeModel
  const image: pikaso.ImageModel
  const label: pikaso.LabelModel
  const text: pikaso.TextModel
  const json: pikaso.JsonData
}
`

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await writeFile(`${output}/globals.d.ts`, globals)

let total = 0

for (const file of await readdir(docs)) {
  const source = await readFile(`${docs}/${file}`, 'utf8')
  const folder = `${output}/${file.replace('.mdx', '')}`

  await mkdir(folder)

  for (const [index, [, code]] of [
    ...source.matchAll(/^```ts\n([\s\S]*?)^```$/gm)
  ].entries()) {
    const name = code.match(/^\/\/ file: (.+)\.ts$/m)?.[1] ?? `sample-${index}`

    await writeFile(`${folder}/${name}.ts`, `${code}\nexport {}\n`)
    total += 1
  }
}

await writeFile(
  `${output}/tsconfig.json`,
  JSON.stringify({
    compilerOptions: {
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      target: 'ES2022',
      module: 'ESNext',
      moduleResolution: 'bundler',
      lib: ['ES2022', 'DOM', 'DOM.Iterable'],
      types: ['node']
    },
    include: ['**/*']
  })
)

try {
  execFileSync('npx', ['tsc', '-p', output], { stdio: 'inherit' })
  console.log(`All ${total} samples have the right types`)
} catch {
  process.exitCode = 1
}
