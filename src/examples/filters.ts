import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  const photo = await editor.shapes.image.insert('/images/surf.webp', {
    x: 120,
    y: 20,
    width: 480,
    height: 320
  })

  photo.addFilter({ name: 'Contrast', options: { contrast: 15 } })
  photo.select()
}

export const actions: Action[] = [
  editor => editor.selection.addFilter({ name: 'Grayscale' }),
  editor => editor.selection.addFilter({ name: 'Sepia' }),
  editor => editor.selection.addFilter({ css: 'blur(6px)' }),
  editor => editor.selection.removeFilter({ css: 'blur(6px)' }),
  editor => editor.undo()
]
