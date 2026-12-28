import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/dog-wide.webp', { size: 'cover' })

  editor.cropper.start({ circular: true, fixed: true, radius: 180 })
  editor.cropper.zoom(1.2)
}

export const actions: Action[] = [
  {
    label: 'Zoom in',
    run: editor => editor.cropper.zoom(2),
    isEnabled: editor => editor.cropper.isActive
  },
  {
    label: 'Zoom out',
    run: editor => editor.cropper.zoom(1),
    isEnabled: editor => editor.cropper.isActive
  },
  {
    label: 'Crop',
    run: editor => editor.cropper.crop(),
    isEnabled: editor => editor.cropper.isActive
  }
]
