import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default function (editor: Pikaso) {
  const { shapes } = editor

  shapes.rect.insert({
    x: 40,
    y: 40,
    width: 130,
    height: 100,
    cornerRadius: 16,
    fill: '#ff6545'
  })
  shapes.circle.insert({ x: 270, y: 90, radius: 52, fill: '#1a73f0' })
  shapes.ellipse.insert({
    x: 440,
    y: 90,
    radiusX: 78,
    radiusY: 46,
    fill: '#ffd23f'
  })
  shapes.triangle.insert({ x: 610, y: 104, radius: 62, fill: '#0f7a4f' })
  shapes.polygon.insert({
    x: 105,
    y: 246,
    sides: 6,
    radius: 58,
    fill: '#2a033a'
  })
  shapes.line.insert({
    points: [210, 290, 270, 200, 330, 290],
    stroke: '#ff6545',
    strokeWidth: 10,
    lineCap: 'round',
    lineJoin: 'round'
  })
  shapes.arrow.insert({
    points: [380, 246, 500, 246],
    fill: '#2a033a',
    stroke: '#2a033a',
    strokeWidth: 8,
    pointerLength: 22,
    pointerWidth: 26
  })
  shapes.svg.insert({
    id: 'heart',
    data: 'M12 21.6C6 16 1 11.3 1 7.2 1 3.4 4 2 6.3 2 7.6 2 10.4 2.5 12 6.5 13.6 2.5 16.5 2 17.7 2 20.3 2 23 3.6 23 7.2 23 11.3 18 15.8 12 21.6z',
    x: 555,
    y: 196,
    scaleX: 4.6,
    scaleY: 4.6,
    fill: '#ff6545'
  })
}

export const actions: Action[] = [
  {
    label: 'Change the color',
    run: editor => editor.board.find('heart')?.update({ fill: '#1a73f0' })
  },
  {
    label: 'Animate',
    run: editor =>
      editor.board.find('heart')?.to({ scaleX: 6, scaleY: 6, duration: 0.4 })
  },
  {
    label: 'Duplicate',
    run: editor => editor.board.find('heart')?.duplicate({ x: 420, y: 180 })
  },
  {
    label: 'Delete',
    run: editor => editor.board.find('heart')?.delete(),
    isEnabled: editor => Boolean(editor.board.find('heart'))
  }
]
