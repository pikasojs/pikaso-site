import type Pikaso from 'pikaso'
import type { Settings } from 'pikaso'

import type { Action } from '../scripts/examples'

export const settings: Settings = {
  measurement: {
    margin: 20,
    background: { fill: '#2a033a', cornerRadius: 6 },
    text: { fill: '#ffffff', fontSize: 14, padding: 6 }
  }
}

export default function (editor: Pikaso) {
  const card = editor.shapes.rect.insert({
    x: 80,
    y: 50,
    width: 220,
    height: 140,
    cornerRadius: 14,
    fill: '#ff6545'
  })

  card.select()
}

export const actions: Action[] = [
  {
    label: 'Draw another one',
    run: editor => editor.shapes.rect.draw({ fill: '#1a73f0' }),
    isOn: editor => editor.board.activeDrawing === 'Rect'
  }
]
