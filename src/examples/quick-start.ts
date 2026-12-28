import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  editor.board.background.fill('#e8341c')

  await editor.shapes.image.insert('/images/pizza.webp', {
    x: 370,
    y: 60,
    width: 320,
    height: 320,
    cornerRadius: 160,
    crop: { x: 73, y: 72, width: 815, height: 815 }
  })

  const title = editor.shapes.text.insert({
    id: 'title',
    text: '2 for 1\nTuesday',
    x: 40,
    y: 40,
    fontSize: 80,
    lineHeight: 0.95,
    fontFamily: 'Gabarito',
    fontStyle: '800',
    fill: '#fff3dc'
  })

  title.select()
}

export const actions: Action[] = [
  {
    label: 'Change the text',
    run: editor =>
      editor.board.find('title')?.update({ text: '3 for 2\nFriday' })
  },
  {
    label: 'Change the color',
    run: editor => editor.board.background.fill('#0f7a4f')
  }
]
