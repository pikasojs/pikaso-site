import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })

  const label = editor.shapes.label.insert({
    container: { x: 40, y: 40 },
    tag: { fill: '#ffe45c', cornerRadius: 8 },
    text: { text: 'Surf school', fontSize: 28, padding: 12 }
  })

  label.select()
}

export const actions: Action[] = [
  {
    label: 'Zoom in',
    run: editor => editor.zoom.by(1.25)
  },
  {
    label: 'Zoom out',
    run: editor => editor.zoom.by(0.8)
  },
  {
    label: 'Move the view',
    run: editor => editor.zoom.pan({ x: 60, y: 0 })
  },
  {
    label: 'Fit the label',
    run: editor => editor.zoom.fit(editor.selection.list),
    isEnabled: editor => editor.selection.list.length > 0
  },
  {
    label: 'Normal view',
    run: editor => editor.zoom.reset(),
    isEnabled: editor => editor.zoom.scale !== 1
  }
]
