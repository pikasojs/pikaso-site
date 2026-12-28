const sources = import.meta.glob<string>('./examples/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true
})

/**
 * Returns the code of an example as the docs show it: without the function
 * around it, and with its actions apart
 */
export function readExample(name: string) {
  const source = sources[`./examples/${name}.ts`]

  if (!source) {
    throw new Error(`The example does not exist: ${name}`)
  }

  const body = source.match(
    /export default (?:async )?function \(editor: Pikaso\) \{\n([\s\S]*?)\n\}\n/
  )
  const imports = source.match(/^import \{.*\} from 'pikaso'$/gm) ?? []
  const actions = [
    ...source.matchAll(/^(?: {2}|.*Action\[\] = \[)editor => (.+?),?\]?$/gm)
  ]

  if (!body) {
    throw new Error(`The example has no default function: ${name}`)
  }

  const code = body[1].replace(/^ {2}/gm, '')

  return {
    code: imports.length > 0 ? `${imports.join('\n')}\n\n${code}` : code,
    actions: actions.map(([, call]) => call)
  }
}
