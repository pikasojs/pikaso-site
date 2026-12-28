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
  {
    label: 'Rotate by 20°',
    run: editor => editor.rotation.transform(20)
  },
  {
    label: 'Straighten by 5°',
    run: editor => editor.rotation.straighten(5)
  },
  {
    label: 'Flip sideways',
    run: editor => editor.flip.horizontal()
  },
  {
    label: 'Flip upside down',
    run: editor => editor.flip.vertical()
  }
]
