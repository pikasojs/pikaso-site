// Writes the page for coding agents and the index of the skills from the skill
// of the installed Pikaso, so all of them always say the same
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cp, mkdir, readFile, rm, utimes, writeFile } from 'node:fs/promises'

const skill = 'node_modules/pikaso/skills/pikaso'
const files = 'public/agents'
const skills = 'public/.well-known/agent-skills'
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

// `npx skills add https://pikaso.app` and other tools look for this index
const [, description] = source.match(/^description: (.+)$/m)
const parts = ['SKILL.md', ...starter.map(file => `assets/editor/${file}`)]
const folder = '.astro/skill'

await rm(skills, { recursive: true, force: true })
await rm(folder, { recursive: true, force: true })
await mkdir(skills, { recursive: true })
await cp(skill, folder, { recursive: true })

// the same skill has to give the same archive, or each build is an update
for (const part of parts) {
  const date = new Date('2026-01-01T00:00:00Z')

  await utimes(`${folder}/${part}`, date, date)
}

// not .tar.gz, because some servers unpack it on the way
const archive = execFileSync('zip', ['-qX', '-', ...parts], {
  cwd: folder,
  env: { ...process.env, TZ: 'UTC' }
})
const digest = createHash('sha256').update(archive).digest('hex')

await writeFile(`${skills}/pikaso.zip`, archive)
await writeFile(
  `${skills}/index.json`,
  JSON.stringify(
    {
      $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
      skills: [
        {
          name: 'pikaso',
          type: 'archive',
          description,
          url: '/.well-known/agent-skills/pikaso.zip',
          digest: `sha256:${digest}`
        }
      ]
    },
    null,
    2
  )
)
