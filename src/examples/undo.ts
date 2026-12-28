import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  const ball = editor.shapes.circle.insert({
    id: 'ball',
    x: 120,
    y: 130,
    radius: 60,
    fill: '#ff6545'
  })

  ball.select()
}

export const actions: Action[] = [
  editor => editor.board.find('ball')?.update({ fill: '#1a73f0' }),
  editor => editor.board.find('ball')?.to({ x: 580, duration: 0.6 }),
  editor => editor.undo(),
  editor => editor.redo()
]
