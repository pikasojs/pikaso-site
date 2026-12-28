import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })
}

export const actions: Action[] = [
  editor => editor.board.background.fill('#ff654566'),
  editor => editor.board.background.image.addFilter({ name: 'Grayscale' }),
  editor => editor.undo()
]
