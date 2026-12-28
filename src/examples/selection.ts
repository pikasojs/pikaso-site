import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  const { shapes, selection } = editor

  shapes.circle.insert({ x: 140, y: 130, radius: 70, fill: '#1a73f0' })
  shapes.rect.insert({
    x: 290,
    y: 60,
    width: 140,
    height: 140,
    fill: '#ff6545'
  })
  shapes.circle.insert({ x: 580, y: 130, radius: 70, fill: '#0f7a4f' })

  selection.find(shape => shape.type === 'circle')
}

export const actions: Action[] = [
  editor => editor.selection.selectAll(),
  editor => editor.selection.duplicate(),
  editor => editor.selection.delete(),
  editor => editor.selection.deselectAll(),
  editor => editor.undo()
]
