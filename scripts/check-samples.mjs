// Checks the types of all TypeScript samples in the docs
import { execFileSync } from 'node:child_process'
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'

import { compilerOptions, globals } from './samples.mjs'

const docs = 'src/content/docs/docs'
const output = 'node_modules/.samples'

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await writeFile(`${output}/globals.d.ts`, globals)

// the starter editor for agents
await cp('public/agents/editor.ts.txt', `${output}/editor.ts`)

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
  JSON.stringify({ compilerOptions, include: ['**/*'] })
)

try {
  execFileSync('npx', ['tsc', '-p', output], { stdio: 'inherit' })
  console.log(`All ${total} samples have the right types`)
} catch {
  process.exitCode = 1
}
