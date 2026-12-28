import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  editor.shapes.pencil.draw({
    stroke: '#ff6545',
    strokeWidth: 8
  })
}

export const actions: Action[] = [
  editor => editor.shapes.rect.draw({ fill: '#1a73f0' }),
  editor => editor.shapes.circle.draw({ fill: '#ffd23f' }),
  editor => editor.shapes.arrow.draw({ stroke: '#2a033a', strokeWidth: 6 }),
  editor => editor.board.setActiveDrawing(null),
  editor => editor.undo()
]
