// Writes the pages of the API reference, from the types and the comments of
// the installed Pikaso
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

import { defaultSettings, defaultTransformerSettings } from 'pikaso'
import { format } from 'prettier'
import { makeRecursiveVisitor, ReflectionKind } from 'typedoc'

import { apiGroups } from '../src/api-pages.ts'
import {
  collectSource,
  findWrongExamples,
  readExports,
  readTypeCode
} from './api-source.mjs'

const output = 'src/content/docs/api'
const oldOutput = 'public/api'

await collectSource()

const reflections = await readExports()
const typeCode = await readTypeCode()

const pages = apiGroups.flatMap(group => group.pages)
const listed = pages.flatMap(({ names, kinds = [] }) => [...names, ...kinds])
const missing = listed.filter(name => !reflections.has(name))

if (missing.length > 0) {
  throw new Error(`Pikaso does not export ${missing.join(', ')}`)
}

pages
  .at(-1)
  .names.push(...[...reflections.keys()].filter(name => !listed.includes(name)))

const isClass = reflection => reflection.kindOf(ReflectionKind.Class)
const isMethod = member => Boolean(member.signatures)

const getSignature = member =>
  member.signatures?.[0] ?? member.getSignature ?? member.setSignature

const getComment = member => getSignature(member)?.comment ?? member.comment

const getType = ({ type, getSignature, setSignature }) =>
  type ?? getSignature?.type ?? setSignature?.parameters[0].type

const getConstructor = reflection =>
  reflection.children?.find(({ kind }) => kind === ReflectionKind.Constructor)

const getSlug = title =>
  title
    .toLowerCase()
    .replace(/[^\w -]/g, '')
    .replaceAll(' ', '-')

const isMain = (page, reflection) => page.title === `${reflection.name} class`

// a title on the page of its class is short, others start with their class
const getMemberTitle = (page, reflection, member) =>
  (isMain(page, reflection) ? '' : `${reflection.name}.`) +
  member.name +
  (isMethod(member) ? '()' : '')

/**
 * The members that a class or a type adds, or changes
 */
const getOwnMembers = reflection =>
  (reflection.children ?? []).filter(
    member =>
      member.kind !== ReflectionKind.Constructor &&
      !member.inheritedFrom &&
      !(isClass(reflection) && isRepeated(member))
  )

/**
 * Checks whether a member says the same as the one that it overrides
 */
function isRepeated(member) {
  const original = member.overwrites?.reflection
  const print = ({ signatures, ...rest }) =>
    JSON.stringify([
      getText(getComment({ signatures, ...rest })?.summary),
      signatures?.map(({ parameters, type }) => [
        parameters?.map(({ type }) => printType(type)),
        printType(type)
      ])
    ])

  return Boolean(original) && print(member) === print(original)
}

// a reference to Konva has only the last part of its name, like our own types
const konvaNames = makeRecursiveVisitor({
  reference(type) {
    if (type.package === 'konva') {
      type.name = type.name.replace(/^(Konva\.)?/, 'Konva.')
      delete type.typeArguments
    }
  },
  reflection({ declaration }) {
    ;[
      ...(declaration.children ?? []),
      ...(declaration.signatures ?? []),
      ...(declaration.signatures ?? []).flatMap(({ parameters }) => parameters)
    ].forEach(member => member?.type?.visit(konvaNames))
  }
})

/**
 * Returns a type as TypeScript, with the names of the types that TypeScript has
 * written out
 */
function printType(type) {
  type.visit(konvaNames)

  return type
    .toString()
    .replaceAll(
      'ShapeModel<Konva.Shape | Konva.Group, Konva.ShapeConfig>',
      'ShapeModel'
    )
    .replaceAll('Konva.CanvasConfig & {} & {} | undefined', 'ExportImageConfig')
    .replaceAll('"', "'")
}

/**
 * The address of each export, and of each member as `Class.member`
 */
const links = new Map()

/**
 * How to reach a class, such as `editor.selection`
 */
const paths = new Map([['Pikaso', 'editor']])

for (const page of pages) {
  const url = `/api/${page.slug}/`

  for (const name of page.names) {
    const reflection = reflections.get(name)

    links.set(name, isMain(page, reflection) ? url : `${url}#${getSlug(name)}`)

    getOwnMembers(reflection).forEach(member =>
      links.set(
        `${name}.${member.name}`,
        `${url}#${getSlug(getMemberTitle(page, reflection, member))}`
      )
    )
  }
}

for (const { slug, kinds = [] } of pages) {
  kinds
    .filter(name => !links.has(name))
    .forEach(name => links.set(name, `/api/${slug}/#${getSlug(name)}`))
}

for (const [owner, path] of [
  ['Pikaso', 'editor'],
  ['Board', 'editor.board'],
  ['BaseShapes', 'editor.shapes']
]) {
  for (const { name, type } of reflections.get(owner).children) {
    const reflection = reflections.get(type?.name)

    if (reflection && isClass(reflection) && !paths.has(type.name)) {
      paths.set(type.name, `${path}.${name}`)
    }
  }
}

const linkedNames = new RegExp(
  `((?<![\\w'.])(?:Konva\\.(?!Vector2d)\\w+|${[...reflections.keys()].join('|')})(?![\\w']))`
)

/**
 * Returns a type as Markdown with links
 */
function linkType(type) {
  const parts = printType(type)
    .split(linkedNames)
    .map((part, index) => {
      // Markdown removes a space at both ends of a code
      const code = `\`${part.replace(/^ .* $/, ' $& ')}\``
      const url = part.startsWith('Konva.')
        ? `https://konvajs.org/api/${part.replace(/Config$/, '')}.html`
        : links.get(part)

      return index % 2 === 1 ? `[${code}](${url})` : part && code
    })

  return `<span class="type">${parts.join('')}</span>`
}

/**
 * Returns the text of a comment as Markdown. The owner is the class that a link
 * such as [[undo]] belongs to
 */
function getText(parts = [], owner) {
  return (
    parts
      .map(({ text }) => text)
      .join('')
      .trim()
      // a sentence that ends with its line and has no dot
      .replace(/([\w)`\]])\n(?=[A-Z][a-z])/g, '$1. ')
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]?/g, (_, name, label) => {
        const target = name.trim()
        const title = (label ?? target).trim()
        const url = target.startsWith('https:')
          ? target
          : (links.get(`${owner}.${target}`) ?? links.get(target))

        return url ? `[${title}](${url})` : title
      })
  )
}

// a text such as "The [[Board]]" says no more than the type next to it
const isTypeOnly = text =>
  /^((the|array|list|of) )*\[[^\]]+\]\(\S+\)$/i.test(text)

const getTags = (comment, ...names) =>
  comment?.blockTags.filter(({ tag }) => names.includes(tag)) ?? []

const formatCode = async code => {
  const formatted = await format(code, {
    parser: 'typescript',
    semi: false,
    singleQuote: true,
    trailingComma: 'none',
    arrowParens: 'avoid',
    objectWrap: 'collapse'
  })

  return `\`\`\`ts\n${formatted.trim()}\n\`\`\``
}

const getExampleCode = ({ content }) =>
  getText(content).match(/```(?:ts)?\n([\s\S]+?)\n```/)?.[1] ?? ''

const wrongExamples = await findWrongExamples(
  [...reflections.values()]
    .flatMap(reflection => [reflection, ...(reflection.children ?? [])])
    .flatMap(member => getTags(getComment(member), '@example'))
    .map(getExampleCode)
)

async function describeExamples(comment) {
  const examples = getTags(comment, '@example').filter(
    example => !wrongExamples.has(getExampleCode(example))
  )

  return Promise.all(
    examples.map(async example => {
      const title = getText(example.content).split('```')[0].trim()
      const code = await formatCode(getExampleCode(example))

      return title ? `${title}:\n\n${code}` : code
    })
  )
}

const joinBlocks = blocks => blocks.flat(9).filter(Boolean).join('\n\n')

/**
 * Returns a table without its empty columns. A narrow page shows no titles, so
 * the cells after the type get a label
 */
function createTable(titles, rows) {
  const columns = [...titles.keys()].filter(
    index => index === 0 || rows.some(row => row[index])
  )
  const labeled = rows.map(row =>
    row.map((cell, index) =>
      cell && index > 1 && titles[index] !== 'Description'
        ? `<span data-label="${titles[index].replaceAll('`', '')}">${cell}</span>`
        : cell
    )
  )
  const createRow = row =>
    `| ${columns
      .map(index =>
        (row[index] ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ')
      )
      .join(' | ')} |`

  return (
    rows.length > 0 && [
      `<div class="api-table${columns.length > 3 && titles.includes('Default') ? ' is-long' : ''}">`,
      [titles, titles.map(() => '---'), ...labeled].map(createRow).join('\n'),
      '</div>'
    ]
  )
}

const createAnchor = (id, code) => `<span id="${id}">\`${code}\`</span>`

/**
 * Returns the type of a property, or the default of a type parameter
 */
function getPropertyType(member) {
  const type = getType(member)
  const parameter = member.parent?.typeParameters?.find(
    ({ name }) => name === type?.name
  )

  return links.has(parameter?.default?.name) ? parameter.default : type
}

/**
 * Returns the text of a property. If the one of a part of the editor or the
 * board only repeats its name, it is what the page of that part says
 */
function describeProperty(member, owner) {
  const comment = getComment(member)
  const text = getText(comment?.summary, owner)
  const name = getPropertyType(member)?.name
  const component = pages.find(({ names }) => names.includes(name))
  const isEmpty = /^(Represents (the )?\[[^\]]+\]\S+( \w+)?)?$/.test(text)

  return isEmpty && component && ['Pikaso', 'Board'].includes(owner)
    ? component.description
    : [text, ...getTags(comment, '@remarks').map(tag => getText(tag.content))]
        .filter(Boolean)
        .join('\n\n')
        .replace(/([^.:])\n\n/g, '$1. ')
        .replace(/\s+/g, ' ')
}

/**
 * Returns the properties of a type and of the objects in it, such as
 * `keyboard.enabled`
 */
function flattenProperties(members, prefix = '') {
  return members.flatMap(member => {
    let type = getType(member)

    while (['Partial', 'Nullable'].includes(type?.name)) {
      type = type.typeArguments[0]
    }

    const children = type?.declaration?.children
    const name = `${prefix}${member.name}`

    return children
      ? flattenProperties(children, `${name}.`)
      : [{ name, member }]
  })
}

function describeProperties(page, reflection, defaults) {
  const members = getOwnMembers(reflection).filter(member => !isMethod(member))
  const rows = flattenProperties(members).map(({ name, member }) => {
    const title = getMemberTitle(page, reflection, { ...member, name })
    const value = name
      .split('.')
      .reduce((object, key) => object?.[key], defaults)
    const hasValue =
      value !== undefined &&
      (Array.isArray(value) || !(value instanceof Object))

    return [
      createAnchor(getSlug(title), name + (member.flags.isOptional ? '?' : '')),
      getType(member) ? linkType(getPropertyType(member)) : '',
      hasValue
        ? `\`${JSON.stringify(value).replaceAll('"', "'").replaceAll(',', ', ')}\``
        : '',
      describeProperty(member, reflection.name)
    ]
  })

  return createTable(['Name', 'Type', 'Default', 'Description'], rows)
}

/**
 * Returns the signature, the parameters, the result and the examples
 */
async function describeSignature(signature, owner) {
  const { comment, parameters = [], type, typeParameters = [] } = signature
  const isConstructor = signature.kindOf(ReflectionKind.ConstructorSignature)
  // a parameter that the function takes apart has no name
  const getName = ({ name, type }) =>
    name === '__namedParameters' ? type.toString().toLowerCase() : name
  const isOptional = ({ flags, defaultValue }) =>
    flags.isOptional || defaultValue !== undefined

  const generics = typeParameters.map(
    ({ name, type, default: value }) =>
      name +
      (type ? ` extends ${printType(type)}` : '') +
      (value ? ` = ${printType(value)}` : '')
  )
  const code = await formatCode(
    `interface Owner { ${signature.name}${generics.length > 0 ? `<${generics}>` : ''}(${parameters
      .map(
        parameter =>
          getName(parameter) +
          (isOptional(parameter) ? '?' : '') +
          `: ${printType(parameter.type)}`
      )
      .join(', ')})${isConstructor ? '' : `: ${printType(type)}`} }`
  )
  const [result] = getTags(comment, '@returns')
  const resultText = getText(result?.content, owner).split('\n\n')[0]
  const hasResult =
    !isConstructor && (resultText || linkType(type).includes(']('))

  return [
    '<div class="api-signature">',
    code
      .replace(/interface Owner {\n|\n}(?=\n```$)/g, '')
      .replace(/^ {2}/gm, '')
      .replace('\n', isConstructor ? '\nnew ' : '\n'),
    '</div>',
    getText(comment?.summary, owner),
    parameters
      .map(parameter => {
        const { defaultValue: value } = parameter
        const text = getText(parameter.comment?.summary, owner)
        const notes = [
          !isTypeOnly(text) && text.replace(/\s+/g, ' '),
          value && !['{}', '...'].includes(value) && `Default: \`${value}\``
        ]

        return (
          `- \`${getName(parameter)}\`${isOptional(parameter) ? ' (optional)' : ''} ` +
          [linkType(parameter.type), notes.filter(Boolean).join('. ')]
            .filter(Boolean)
            .join(': ')
        )
      })
      .join('\n'),
    hasResult &&
      `**Returns** ${[linkType(type), !isTypeOnly(resultText) && resultText]
        .filter(Boolean)
        .join(': ')}`,
    getTags(comment, '@remarks').map(tag => getText(tag.content, owner)),
    await describeExamples(comment),
    getTags(comment, '@see').map(tag => `See ${getText(tag.content, owner)}`)
  ]
}

const describeSignatures = ({ signatures }, owner) =>
  Promise.all(signatures.map(signature => describeSignature(signature, owner)))

const describeParents = ({ extendedTypes = [] }) =>
  extendedTypes.length > 0 &&
  `Extends ${extendedTypes.map(linkType).join(' and ')}.`

/**
 * Returns the names of all members that a class has from another class
 */
function describeInherited(reflection) {
  const own = getOwnMembers(reflection)
  const parent = reflections.get(reflection.extendedTypes?.[0].name)
  const members = getOwnMembers(parent ?? {}).filter(
    ({ name }) => !own.some(member => member.name === name)
  )

  return (
    members.length > 0 && [
      '## Inherited',
      `These come from [\`${parent.name}\`](${links.get(parent.name)}):`,
      '<div class="api-names">',
      members
        .map(member => {
          const title = member.name + (isMethod(member) ? '()' : '')

          return `- [\`${title}\`](${links.get(`${parent.name}.${member.name}`)})`
        })
        .join('\n'),
      '</div>'
    ]
  )
}

async function describeClass(page, reflection) {
  const hasPage = isMain(page, reflection)
  const maker = getConstructor(reflection)
  const path = paths.get(reflection.name)
  const isMadeByReader =
    getComment(maker)?.summary && (!path || reflection.name === 'Pikaso')
  const methods = await Promise.all(
    getOwnMembers(reflection)
      .filter(isMethod)
      .map(async member => [
        `### ${getMemberTitle(page, reflection, member)}`,
        await describeSignatures(member, reflection.name)
      ])
  )
  const examples = await Promise.all(
    [reflection.comment, !isMadeByReader && getComment(maker)]
      .filter(Boolean)
      .map(describeExamples)
  )
  const properties = describeProperties(page, reflection)
  const makerText = isMadeByReader && [
    `${hasPage ? '##' : '###'} new ${reflection.name}()`,
    await describeSignatures(maker, reflection.name)
  ]

  return [
    !hasPage && [
      `## ${reflection.name}`,
      path && `Use it as \`${path}\`.`,
      getText(reflection.comment?.summary, reflection.name)
    ],
    describeParents(reflection),
    examples.flat().length > 0 && [hasPage && '## Examples', examples],
    reflection.name === 'Pikaso' && makerText,
    properties && [hasPage && '## Properties', properties],
    methods.length > 0 && [hasPage && '## Methods', methods],
    reflection.name !== 'Pikaso' && makerText,
    hasPage && describeInherited(reflection)
  ]
}

const defaults = {
  BaseSettings: defaultSettings,
  BaseCropperOptions: defaultSettings.cropper,
  RectangleCropperOptions: defaultSettings.cropper
}
const constants = { defaultSettings, defaultTransformerSettings }

async function describeType(page, reflection) {
  const { name, comment } = reflection
  const text = getText(comment?.summary, name)

  if (reflection.kindOf(ReflectionKind.Function)) {
    return [`## ${name}()`, await describeSignatures(reflection)]
  }

  if (reflection.kindOf(ReflectionKind.Variable)) {
    const value = constants[name]
      ? ` = ${JSON.stringify(constants[name])}`
      : `: ${printType(reflection.type)}`

    return [`## ${name}`, text, await formatCode(`const ${name}${value}`)]
  }

  const table =
    reflection.kindOf(ReflectionKind.Interface) &&
    describeProperties(page, reflection, defaults[name])
  const code = typeCode.get(name)
  const others = [...new Set(code.split(linkedNames))].filter(
    other => other !== name && links.has(other)
  )

  return [
    `## ${name}`,
    text,
    describeParents(reflection),
    table ||
      (!reflection.extendedTypes && [
        await formatCode(code),
        others.length > 0 &&
          `See ${others.map(other => `[\`${other}\`](${links.get(other)})`).join(', ')}.`
      ])
  ]
}

/**
 * Returns a table of the classes of one kind. The ones without a text of their
 * own have nothing else than their row
 */
function describeKinds({ kinds }) {
  const rows = kinds.map(name => {
    const { children, extendedTypes } = reflections.get(name)
    const [node, options] = extendedTypes?.[0].typeArguments ?? []
    const insert = children.find(member => member.name === 'insert')
    const hasText = pages.some(page => page.names.includes(name))

    return [
      hasText
        ? `[\`${name}\`](${links.get(name)})`
        : createAnchor(getSlug(name), name),
      paths.has(name) ? `\`${paths.get(name)}\`` : '',
      node && !paths.has(name) ? linkType(node) : '',
      options ? linkType(options) : '',
      insert && !insert.inheritedFrom ? linkType(insert.signatures[0].type) : ''
    ]
  })

  return createTable(
    ['Class', 'Use it as', 'Node', 'Options', '`insert()` returns'],
    rows
  )
}

async function getGuideLinks({ guides = [] }) {
  const titles = await Promise.all(
    guides.map(async slug => {
      const text = await readFile(`src/content/docs/docs/${slug}.mdx`, 'utf8')

      return `[${text.match(/^title: (.+)$/m)[1]}](/docs/${slug}/)`
    })
  )

  return titles.length > 0 && `Guides: ${titles.join(', ')}.`
}

const getLabel = ({ title }) => title.replace(/ class(es)?$/, '')

async function writePage(slug, { title, label, description }, blocks) {
  const body = joinBlocks(blocks)
  const ids = [
    ...[...body.matchAll(/^##+ (.+)$/gm)].map(match => getSlug(match[1])),
    ...[...body.matchAll(/<span id="([^"]+)"/g)].map(match => match[1])
  ]
  const twice = ids.find((id, index) => ids.indexOf(id) !== index)

  if (twice) {
    throw new Error(`The API page ${slug} has two anchors #${twice}`)
  }

  await writeFile(
    `${output}/${slug}.md`,
    [
      '---',
      `title: ${JSON.stringify(title)}`,
      `description: ${JSON.stringify(description)}`,
      'editUrl: false',
      `sidebar: { label: ${JSON.stringify(label)} }`,
      '---',
      '',
      body,
      ''
    ].join('\n')
  )
}

await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })

for (const page of pages) {
  const main = reflections.get(page.names[0])
  const all = page.names.map(name => reflections.get(name))
  const classes = all.filter(isClass)
  const types = all.filter(reflection => !isClass(reflection))
  const path = paths.get(main.name)
  const kinds = page.kinds && ['## Kinds', describeKinds(page)]

  await writePage(page.slug, { ...page, label: getLabel(page) }, [
    page.description,
    [
      isMain(page, main) && path && `Use it as \`${path}\`.`,
      await getGuideLinks(page)
    ]
      .filter(Boolean)
      .join(' '),
    !isMain(page, main) && kinds,
    await Promise.all(classes.map(item => describeClass(page, item))),
    isMain(page, main) && kinds,
    await Promise.all(types.map(item => describeType(page, item)))
  ])
}

await writePage(
  'index',
  {
    title: 'API reference',
    label: 'API reference',
    description:
      'Every class, method, option and type of Pikaso, grouped by what it is for.'
  },
  [
    'Every class, method, option and type of Pikaso, grouped by what it is for. To learn how to use them, start with the [guides](/docs/).',
    apiGroups.map(group => [
      `## ${group.label}`,
      '<div class="api-cards">',
      group.pages
        .map(page => {
          const path = paths.get(page.names[0])

          return `- [${getLabel(page)}](/api/${page.slug}/) ${path ? `\`${path}\` ` : ''}<span>${page.description}</span>`
        })
        .join('\n'),
      '</div>'
    ]),
    '## All names',
    '<div class="api-names">',
    [...links]
      .filter(([name]) => !name.includes('.'))
      .sort(([one], [other]) => one.localeCompare(other))
      .map(([name, url]) => `- [\`${name}\`](${url})`)
      .join('\n'),
    '</div>'
  ]
)

// the addresses of the previous reference go to the class or the type
const oldPages = (await readFile('scripts/old-api-pages.txt', 'utf8'))
  .trim()
  .split('\n')
  .filter(page => page !== 'index.html')

await rm(oldOutput, { recursive: true, force: true })

for (const page of oldPages) {
  const url = links.get(page.replace(/^\w+\/|\.html$/g, '')) ?? '/api/'
  const file = `${oldOutput}/${page}`

  await mkdir(dirname(file), { recursive: true })
  await writeFile(
    file,
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><link rel="canonical" href="https://pikaso.app${url.split('#')[0]}"><meta http-equiv="refresh" content="0;url=${url}"><a href="${url}">This page has moved</a></html>`
  )
}

console.log(
  `${pages.length + 1} pages of the API, ${oldPages.length} old addresses`
)
wrongExamples.forEach((problem, code) =>
  console.warn(`Left out an example, ${problem}\n  ${code.split('\n')[0]}`)
)
