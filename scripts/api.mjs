// Makes the API reference from the types of the installed Pikaso
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const output = 'public/api'

await rm(output, { recursive: true, force: true })
execFileSync('npx', ['typedoc'], { stdio: 'inherit' })

// links to classes and types that are gone go to the main class
const oldPages = (await readFile('scripts/old-api-pages.txt', 'utf8'))
  .trim()
  .split('\n')
  .filter(page => !existsSync(`${output}/${page}`))

for (const page of oldPages) {
  await mkdir(dirname(`${output}/${page}`), { recursive: true })
  await writeFile(
    `${output}/${page}`,
    '<!doctype html><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="https://pikaso.app/api/classes/Pikaso.html"><meta http-equiv="refresh" content="0;url=/api/classes/Pikaso.html"><a href="/api/classes/Pikaso.html">This page has moved</a>'
  )
}

console.log(`${oldPages.length} old pages forward to the main class`)
