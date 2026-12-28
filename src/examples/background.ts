import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })
}

export const actions: Action[] = [
  {
    label: 'Tint',
    run: editor => editor.board.background.fill('#ff654566')
  },
  {
    label: 'Grayscale',
    run: editor =>
      editor.board.background.image.addFilter({ name: 'Grayscale' })
  },
  {
    label: 'Other photo',
    run: editor => editor.loadFromUrl('/images/pool.webp', { size: 'cover' })
  }
]
