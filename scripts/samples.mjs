/**
 * What the TypeScript samples of the docs and the API take for granted
 */
export const globals = `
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

export const compilerOptions = {
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  target: 'ES2022',
  module: 'ESNext',
  moduleResolution: 'bundler',
  lib: ['ES2022', 'DOM', 'DOM.Iterable'],
  types: ['node']
}
