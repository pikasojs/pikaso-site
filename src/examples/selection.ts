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
  {
    label: 'Select all',
    run: editor => editor.selection.selectAll()
  },
  {
    label: 'Only circles',
    run: editor => editor.selection.find(shape => shape.type === 'circle')
  },
  {
    label: 'Duplicate',
    run: editor => editor.selection.duplicate(),
    isEnabled: editor => editor.selection.list.length > 0
  },
  {
    label: 'Delete',
    run: editor => editor.selection.delete(),
    isEnabled: editor => editor.selection.list.length > 0
  },
  {
    label: 'Deselect',
    run: editor => editor.selection.deselectAll(),
    isEnabled: editor => editor.selection.list.length > 0
  }
]
