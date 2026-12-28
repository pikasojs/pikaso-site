import type Pikaso from 'pikaso'
import type { TextModel } from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  const title = editor.shapes.text.insert({
    text: 'Open house Sunday',
    x: 40,
    y: 40,
    width: 420,
    fontSize: 64,
    fontFamily: 'Gabarito',
    fill: '#2a033a'
  })

  title.toggleStyle('bold', { start: 0, end: 10 })
  title.updateStyle({ fill: '#ff6545' }, { start: 11, end: 17 })

  editor.shapes.label.insert({
    container: { x: 40, y: 210 },
    tag: { fill: '#ffd23f', cornerRadius: 10 },
    text: {
      text: '2 to 4 pm',
      fontSize: 30,
      padding: 14,
      fontFamily: 'Gabarito',
      fontStyle: '700',
      fill: '#2a033a'
    }
  })

  return title
}

export const actions: Action<TextModel>[] = [
  {
    label: 'Underline a word',
    run: (_, title) => title.toggleStyle('underline', { start: 11, end: 17 })
  },
  {
    label: 'Color it',
    run: (_, title) => title.updateStyle({ fill: '#1a73f0' })
  },
  {
    label: 'Change the words',
    run: (_, title) => title.update({ text: 'Sold in one day' })
  },
  {
    label: 'Center it',
    run: (_, title) => title.update({ align: 'center' })
  }
]
