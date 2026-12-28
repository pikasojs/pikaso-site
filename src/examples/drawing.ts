import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  editor.shapes.pencil.draw({
    stroke: '#ff6545',
    strokeWidth: 8
  })
}

export const actions: Action[] = [
  {
    label: 'Pencil',
    run: editor =>
      editor.shapes.pencil.draw({ stroke: '#ff6545', strokeWidth: 8 }),
    isOn: editor => editor.board.activeDrawing === 'Pencil'
  },
  {
    label: 'Rectangle',
    run: editor => editor.shapes.rect.draw({ fill: '#1a73f0' }),
    isOn: editor => editor.board.activeDrawing === 'Rect'
  },
  {
    label: 'Circle',
    run: editor => editor.shapes.circle.draw({ fill: '#ffd23f' }),
    isOn: editor => editor.board.activeDrawing === 'Circle'
  },
  {
    label: 'Arrow',
    run: editor =>
      editor.shapes.arrow.draw({ stroke: '#2a033a', strokeWidth: 6 }),
    isOn: editor => editor.board.activeDrawing === 'Arrow'
  },
  {
    label: 'Stop drawing',
    run: editor => editor.board.setActiveDrawing(null),
    isEnabled: editor => editor.board.activeDrawing !== null
  }
]
