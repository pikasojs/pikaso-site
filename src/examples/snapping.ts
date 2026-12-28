import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  editor.snapGrid.enable()
  editor.snapGrid.setOptions({
    stroke: '#1a73f0',
    strokeWidth: 1.5,
    dash: [5, 5]
  })

  editor.shapes.rect.insert({
    x: 80,
    y: 60,
    width: 180,
    height: 180,
    fill: '#ffd23f'
  })

  const card = editor.shapes.rect.insert({
    x: 400,
    y: 84,
    width: 180,
    height: 110,
    fill: '#ff6545'
  })

  card.select()
}

export const actions: Action[] = [
  {
    label: 'On',
    run: editor => editor.snapGrid.enable(),
    isOn: editor => editor.snapGrid.isActive
  },
  {
    label: 'Off',
    run: editor => editor.snapGrid.disable(),
    isOn: editor => !editor.snapGrid.isActive
  }
]
