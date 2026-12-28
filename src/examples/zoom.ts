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
  editor => editor.zoom.by(1.25),
  editor => editor.zoom.by(0.8),
  editor => editor.zoom.pan({ x: 60, y: 0 }),
  editor => editor.zoom.fit(editor.selection.list),
  editor => editor.zoom.reset()
]
