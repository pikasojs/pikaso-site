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
  {
    label: 'Make it blue',
    run: editor => editor.board.find('ball')?.update({ fill: '#1a73f0' })
  },
  {
    label: 'Move it',
    run: editor => editor.board.find('ball')?.to({ x: 580, duration: 0.6 })
  },
  {
    label: 'Back to the start',
    run: editor => editor.history.jump(-1),
    isEnabled: editor => editor.history.getStep() >= 0
  },
  {
    label: 'Forget all steps',
    run: editor => editor.history.clear(),
    isEnabled: editor => editor.history.getList().length > 0
  }
]
