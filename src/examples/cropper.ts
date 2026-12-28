import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })

  editor.cropper.start({ aspectRatio: 4 / 5, width: 256, height: 320 })
}

export const actions: Action[] = [
  {
    label: 'Crop',
    run: editor => editor.cropper.crop(),
    isEnabled: editor => editor.cropper.isActive
  },
  {
    label: 'Cancel',
    run: editor => editor.cropper.stop(),
    isEnabled: editor => editor.cropper.isActive
  },
  {
    label: '16:9',
    run: editor => {
      editor.cropper.stop()
      editor.cropper.start({ aspectRatio: 16 / 9 })
    }
  },
  {
    label: 'Free',
    run: editor => {
      editor.cropper.stop()
      editor.cropper.start({ keepRatio: false })
    }
  },
  {
    label: 'Round',
    run: editor => {
      editor.cropper.stop()
      editor.cropper.start({ circular: true })
    }
  }
]
