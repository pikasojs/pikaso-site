import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  editor.shapes.text.insert({
    id: 'headline',
    text: 'Just listed',
    x: 40,
    y: 40,
    width: 640,
    height: 180,
    fontFamily: 'Gabarito',
    fontStyle: '800',
    fill: '#2a033a',
    maxFontSize: 120,
    minFontSize: 30
  })
}

export const actions: Action[] = [
  editor => editor.fillTemplate({ headline: 'Sold' }),
  editor => editor.fillTemplate({ headline: 'Just listed by the old harbour' }),
  editor => editor.undo()
]
