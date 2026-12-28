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
  {
    label: 'Grayscale',
    run: editor => editor.selection.addFilter({ name: 'Grayscale' }),
    isEnabled: editor => editor.selection.list.length > 0
  },
  {
    label: 'Sepia',
    run: editor => editor.selection.addFilter({ name: 'Sepia' }),
    isEnabled: editor => editor.selection.list.length > 0
  },
  {
    label: 'Blur',
    run: editor => editor.selection.addFilter({ css: 'blur(6px)' }),
    isEnabled: editor => editor.selection.list.length > 0
  },
  {
    label: 'Remove all',
    run: editor =>
      editor.selection.list.forEach(shape => shape.removeFilter(shape.filters)),
    isEnabled: editor =>
      editor.selection.list.some(shape => shape.filters.length > 0)
  }
]
