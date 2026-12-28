import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })

  editor.shapes.arrow.insert({
    points: [90, 260, 250, 200],
    stroke: '#ffe45c',
    fill: '#ffe45c',
    strokeWidth: 8
  })
}

export const actions: Action[] = [
  editor => editor.rotation.transform(20),
  editor => editor.rotation.straighten(5),
  editor => editor.flip.horizontal(),
  editor => editor.flip.vertical(),
  editor => editor.undo()
]
