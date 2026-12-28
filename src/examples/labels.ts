import type Pikaso from 'pikaso'
import type { LabelModel } from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  await editor.loadFromUrl('/images/puppy.webp', { size: 'cover' })

  const label = editor.shapes.label.insert({
    container: { x: 360, y: 170 },
    tag: {
      fill: '#ffffff',
      cornerRadius: 18,
      pointerDirection: 'down',
      pointerWidth: 26,
      pointerHeight: 20
    },
    text: {
      text: 'Is it Friday yet?',
      fontFamily: 'Gabarito',
      fontStyle: '700',
      fontSize: 40,
      padding: 18,
      fill: '#2a033a'
    }
  })

  label.select()

  return label
}

export const actions: Action<LabelModel>[] = [
  {
    label: 'Longer text',
    run: (_, label) =>
      label.updateText({ text: 'I heard the fridge.\nI was asleep.' })
  },
  {
    label: 'Yellow box',
    run: (_, label) => label.updateTag({ fill: '#ffd23f' })
  },
  {
    label: 'No pointer',
    run: (_, label) => label.updateTag({ pointerDirection: 'none' })
  },
  {
    label: 'See-through',
    run: (_, label) => label.update({ opacity: 0.6 })
  }
]
