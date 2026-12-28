// Reads the types, the comments and the examples of the installed Pikaso
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

import { Application, ReflectionKind, TSConfigReader } from 'typedoc'
import ts from 'typescript'

import { compilerOptions, globals } from './samples.mjs'

const folder = resolve('node_modules/.pikaso')

// exported by accident, only the editor of the texts uses them
const internal = [
  'TextChange',
  'TextFieldRange',
  'TextPiece',
  'TextSessionOptions',
  'TextShortcut',
  'TextState',
  'TextStep'
]

/**
 * Collects the source of Pikaso from the source map of the package. The
 * declarations have the same comments, but not the short names of all types and
 * the defaults of the parameters. They are used for the files that have nothing
 * but types, because these are not in the source map
 */
export async function collectSource() {
  const map = JSON.parse(
    await readFile('node_modules/pikaso/umd/pikaso.min.js.map', 'utf8')
  )

  await rm(folder, { recursive: true, force: true })
  await cp('node_modules/pikaso/esm', folder, {
    recursive: true,
    filter: file => !file.endsWith('.js')
  })

  for (const [index, name] of map.sources.entries()) {
    if (name.startsWith('../src/')) {
      const file = name.replace('../src', folder)

      await rm(file.replace(/\.ts$/, '.d.ts'), { force: true })
      await mkdir(dirname(file), { recursive: true })
      await writeFile(file, map.sourcesContent[index])
    }
  }

  await writeFile(
    `${folder}/tsconfig.json`,
    JSON.stringify({
      compilerOptions: {
        ...compilerOptions,
        strictPropertyInitialization: false
      },
      files: ['index.all.d.ts']
    })
  )
}

/**
 * Returns the public exports by their name
 */
export async function readExports() {
  const app = await Application.bootstrap(
    {
      entryPoints: [`${folder}/index.all.d.ts`],
      tsconfig: `${folder}/tsconfig.json`,
      excludePrivate: true,
      excludeProtected: true,
      excludeInternal: true,
      excludeExternals: true,
      externalPattern: [
        '**/node_modules/konva/**',
        '**/node_modules/typescript/**'
      ],
      disableSources: true,
      sort: ['source-order'],
      logLevel: 'Warn'
    },
    [new TSConfigReader()]
  )
  const project = await app.convert()
  const reflections = new Map(
    project?.children
      ?.filter(({ name }) => !internal.includes(name))
      .filter(({ kind }) => kind !== ReflectionKind.Reference)
      .map(reflection => [reflection.name, reflection])
  )

  if (!reflections.get('Pikaso')?.comment) {
    throw new Error('The types and the comments of Pikaso cannot be read')
  }

  return reflections
}

/**
 * Returns the code of the types by their name
 */
export async function readTypeCode() {
  const code = new Map()

  for (const name of await readdir(`${folder}/types`)) {
    const file = ts.createSourceFile(
      name,
      await readFile(`${folder}/types/${name}`, 'utf8'),
      ts.ScriptTarget.Latest
    )

    file.statements.filter(ts.isDeclarationStatement).forEach(node => {
      if (node.name) {
        code.set(
          node.name.text,
          node.getText(file).replace(/^export (declare )?/, '')
        )
      }
    })
  }

  return code
}

/**
 * Returns the problems of the examples whose types are wrong. A name that is
 * not known, such as a function of the reader, is fine
 */
export async function findWrongExamples(examples) {
  const files = examples.map((_, index) => `${folder}/examples/${index}.ts`)
  const { options } = ts.convertCompilerOptionsFromJson(
    compilerOptions,
    process.cwd()
  )

  await mkdir(`${folder}/examples`)
  await writeFile(`${folder}/examples/globals.d.ts`, globals)

  for (const [index, code] of examples.entries()) {
    await writeFile(
      files[index],
      `import Pikaso from 'pikaso'\n${code}\nexport {}`
    )
  }

  const program = ts.createProgram(
    [`${folder}/examples/globals.d.ts`, ...files],
    options
  )
  const problems = new Map()

  ts.getPreEmitDiagnostics(program)
    .filter(({ code }) => ![2304, 2552].includes(code))
    .forEach(({ file, messageText }) => {
      const code = examples[files.indexOf(file?.fileName)]

      problems.set(code, ts.flattenDiagnosticMessageText(messageText, ' '))
    })

  return problems
}
