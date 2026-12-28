import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/pug.webp', { size: 'cover' })

  editor.cropper.start({ circular: true, fixed: true, radius: 180 })
  editor.cropper.zoom(1.2)
}

export const actions: Action[] = [
  editor => editor.cropper.isActive && editor.cropper.zoom(1),
  editor => editor.cropper.isActive && editor.cropper.zoom(2),
  editor => editor.cropper.crop(),
  editor => editor.undo()
]
