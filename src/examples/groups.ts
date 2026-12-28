import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  const { shapes, board } = editor

  const card = shapes.rect.insert({
    x: 60,
    y: 40,
    width: 460,
    height: 180,
    cornerRadius: 18,
    fill: '#fff3dc'
  })
  const photo = await shapes.image.insert('/images/pizza.webp', {
    x: 80,
    y: 60,
    width: 140,
    height: 140,
    cornerRadius: 70,
    crop: { x: 73, y: 72, width: 815, height: 815 }
  })
  const title = shapes.text.insert({
    text: 'Whole pizza\n€12',
    x: 244,
    y: 88,
    fontSize: 40,
    fontFamily: 'Gabarito',
    fontStyle: '800',
    fill: '#2a033a'
  })

  const group = board.groups.attach([card, photo, title], 'pizza')

  group.container.select()
}

export const actions: Action[] = [
  {
    label: 'Ungroup',
    run: editor => editor.board.groups.ungroup('pizza'),
    isEnabled: editor => Boolean(editor.board.groups.find('pizza'))
  },
  {
    label: 'Group the selection',
    run: editor => editor.selection.group('pizza'),
    isEnabled: editor =>
      editor.selection.list.length > 1 && !editor.board.groups.find('pizza')
  },
  {
    label: 'Select all',
    run: editor => editor.selection.selectAll()
  }
]
