import ts from 'typescript'

const sources = import.meta.glob<string>('./examples/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true
})

/**
 * Moves a piece of code to the left, as far as its least indented line. The
 * first line starts where the piece was cut out
 */
function dedent(code: string) {
  const [first, ...lines] = code.split('\n')
  const indents = lines
    .filter(line => line.trim())
    .map(line => line.search(/\S/))
  const indent = Math.min(...indents)

  return [first, ...lines.map(line => line.slice(indent))].join('\n').trim()
}

/**
 * Reads the label and the code of each action of an example
 */
function readActions(name: string, source: string) {
  const file = ts.createSourceFile(name, source, ts.ScriptTarget.Latest, true)
  const list = file.statements
    .filter(ts.isVariableStatement)
    .flatMap(({ declarationList }) => [...declarationList.declarations])
    .find(declaration => declaration.name.getText() === 'actions')?.initializer

  if (!list) {
    return []
  }

  if (!ts.isArrayLiteralExpression(list)) {
    throw new Error(`The actions of the example are not a list: ${name}`)
  }

  return list.elements.map(action => {
    const values = new Map(
      ts.isObjectLiteralExpression(action)
        ? action.properties
            .filter(ts.isPropertyAssignment)
            .map(property => [property.name.getText(), property.initializer])
        : []
    )
    const label = values.get('label')
    const run = values.get('run')

    if (
      !label ||
      !ts.isStringLiteral(label) ||
      !run ||
      !ts.isArrowFunction(run)
    ) {
      throw new Error(`An action of the example has no label or run: ${name}`)
    }

    const code = run.body.getText()

    return {
      label: label.text,
      code: dedent(ts.isBlock(run.body) ? code.slice(1, -1).trim() : code)
    }
  })
}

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

  if (!body) {
    throw new Error(`The example has no default function: ${name}`)
  }

  // the shape that an example returns is only for its actions
  const code = body[1].replace(/\n\n {2}return \w+$/, '').replace(/^ {2}/gm, '')

  return {
    code: imports.length > 0 ? `${imports.join('\n')}\n\n${code}` : code,
    actions: readActions(name, source)
  }
}
