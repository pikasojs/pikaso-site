import type Pikaso from 'pikaso'
import type { TextModel } from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  const title = editor.shapes.text.insert({
    text: 'Fresh pasta',
    x: 190,
    y: 110,
    fontSize: 64,
    fontFamily: 'Gabarito',
    fontStyle: '800',
    fill: '#2a033a'
  })

  title.select()

  return title
}

export const actions: Action<TextModel>[] = [
  {
    label: 'Around its center',
    run: (_, title) => title.rotate(20)
  },
  {
    label: 'Around its corner',
    run: (_, title) => title.update({ rotation: 20 })
  },
  {
    label: 'Animated',
    run: (_, title) => title.to({ rotation: 20, duration: 0.4 })
  },
  {
    label: 'Flip',
    run: (_, title) => title.flipX()
  }
]
