// Writes the page for coding agents from the skill of the installed Pikaso, so
// both always say the same
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const skill = 'node_modules/pikaso/skills/pikaso'
const files = 'public/agents'
const starter = ['index.html', 'editor.css', 'editor.ts']
// as plain text, because servers take .ts for a video
const getLink = file => `[${file}](https://pikaso.app/agents/${file}.txt)`

const source = await readFile(`${skill}/SKILL.md`, 'utf8')
const [, body] = source.split(/^# Pikaso\n/m)

if (!body) {
  throw new Error('The skill has to start with the heading "# Pikaso"')
}

await rm(files, { recursive: true, force: true })
await mkdir(files, { recursive: true })

for (const file of starter) {
  await cp(`${skill}/assets/editor/${file}`, `${files}/${file}.txt`)
}

const text = body
  // the starter is on the site too, for agents without the skill
  .replaceAll(/`assets\/editor\/([\w.]+)`/g, (_, file) => getLink(file))
  .replace('the files of `assets/editor`', starter.map(getLink).join(', '))
  // the Markdown version of the page gets the .md back
  .replaceAll(
    /\]\(https:\/\/pikaso\.app\/docs\/([\w-]+)\.md\)/g,
    '](/docs/$1/)'
  )

await writeFile(
  'src/content/docs/docs/agents.mdx',
  `---
title: For agents
description: Everything a coding agent needs to build with Pikaso 4 - how to start, a finished starter editor, the usual mistakes and the guides.
editUrl: https://github.com/pikasojs/pikaso/edit/master/skills/pikaso/SKILL.md
---
${text}`
)
