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
  {
    label: 'Shorter',
    run: editor => editor.board.find('headline')?.update({ text: 'Sold' })
  },
  {
    label: 'Longer',
    run: editor =>
      editor.board
        .find('headline')
        ?.update({ text: 'Just listed by the old harbour' })
  },
  {
    label: 'Smaller box',
    run: editor =>
      editor.board.find('headline')?.update({ width: 320, height: 120 })
  }
]
