import { LabelModel, TextModel } from 'pikaso'

import type { SelectedTextStyle, ShapeModel, TextPart } from 'pikaso'

/**
 * Checks whether a shape is only a line, such as an arrow
 */
export function isLine({ node }: ShapeModel) {
  const { stroke, fill } = node.getAttrs()

  return Boolean(stroke) && !fill
}

/**
 * Returns the color of a shape, and the styles that its whole text has
 *
 * @param letters The style of the selected letters, while a text is edited
 */
export function getStyle(
  shape: ShapeModel,
  letters?: SelectedTextStyle
): Partial<SelectedTextStyle> {
  const { stroke, fill } = shape.node.getAttrs()

  if (!(shape instanceof TextModel || shape instanceof LabelModel)) {
    return { fill: isLine(shape) ? stroke : fill }
  }

  const text = shape.textNode.getAttrs()
  const parts: Partial<TextPart>[] = [{}, ...(text.styles ?? [])]
  const has = (name: 'fontStyle' | 'textDecoration', pattern: RegExp) =>
    parts.every(part => pattern.test(part[name] ?? text[name] ?? ''))

  return {
    bold: has('fontStyle', /bold|[6-9]00/),
    italic: has('fontStyle', /italic/),
    underline: has('textDecoration', /underline/),
    strikethrough: has('textDecoration', /line-through/),
    fill,
    ...letters,
    // the color of a label is the one of its box
    ...(shape instanceof LabelModel && { fill: shape.tagNode.getAttrs().fill })
  }
}
