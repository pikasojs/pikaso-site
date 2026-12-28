import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  const colors = ['#2a033a', '#1a73f0', '#ff6545', '#ffd23f']

  const cards = colors.map((fill, index) =>
    editor.shapes.rect.insert({
      x: 120 + index * 90,
      y: 40 + index * 24,
      width: 170,
      height: 170,
      cornerRadius: 14,
      fill
    })
  )

  cards[1].select()
}

export const actions: Action[] = [
  editor => editor.selection.bringToFront(),
  editor => editor.selection.sendToBack(),
  editor => editor.selection.bringForward(),
  editor => editor.selection.sendBackward(),
  editor => editor.undo()
]
