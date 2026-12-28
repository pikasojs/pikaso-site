import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })

  editor.cropper.start({ aspectRatio: 4 / 5, width: 256, height: 320 })
}

export const actions: Action[] = [
  editor => editor.cropper.crop(),
  editor => editor.undo(),
  editor => editor.cropper.start({ circular: true }),
  editor => editor.cropper.stop(),
  editor => editor.cropper.start({ keepRatio: false })
]
