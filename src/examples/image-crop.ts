import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  const photo = await editor.shapes.image.insert('/images/surf.webp', {
    x: 120,
    y: 20,
    width: 480,
    height: 320
  })

  photo.crop({ x: 100, y: 0, width: 240, height: 240 })
  photo.startCropping()

  // crop again after a double click
  photo.node.on('dblclick dbltap', () => photo.startCropping())
}

export const actions: Action[] = [editor => editor.undo()]
