import { createBoard } from '../board'
import { moveByHand } from '../hand'
import { connectChoice, connectSlider, showCode } from './controls'

const photo = { width: 220, height: 220, cornerRadius: 12 }

export async function startSnap(section: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: 800, height: 560 })
  const { snapGrid, shapes } = editor
  const chosen = { isOn: true, offset: 12, color: '#ff2d6f', isDashed: false }

  // the middle square of a photo of 1300 by 866 pixels
  const crop = { x: 217, y: 0, width: 866, height: 866 }

  await shapes.image.insert('/images/house.webp', {
    ...photo,
    x: 60,
    y: 50,
    crop
  })
  await shapes.image.insert('/images/villa.webp', {
    ...photo,
    x: 300,
    y: 50,
    crop
  })

  const card = await shapes.image.insert('/images/pool.webp', {
    ...photo,
    x: 520,
    y: 290,
    crop
  })

  const update = () => {
    const { isOn, offset, color, isDashed } = chosen

    if (isOn) {
      snapGrid.enable()
    } else {
      snapGrid.disable()
    }

    snapGrid.setOffset(offset)
    snapGrid.setOptions({
      stroke: color,
      strokeWidth: 2,
      dash: isDashed ? [8, 6] : []
    })
    showCode(
      section,
      isOn
        ? [
            'editor.snapGrid.enable()',
            `editor.snapGrid.setOffset(${offset})`,
            'editor.snapGrid.setOptions({',
            `  stroke: '${color}',`,
            `  strokeWidth: 2${isDashed ? ',\n  dash: [8, 6]' : ''}`,
            '})'
          ].join('\n')
        : 'editor.snapGrid.disable()'
    )
  }

  connectChoice(section, 'snap', value => {
    chosen.isOn = value === 'true'
    update()
  })
  connectSlider(section, 'offset', offset => {
    chosen.offset = offset
    update()
  })
  connectChoice(section, 'color', color => {
    chosen.color = color
    update()
  })
  connectChoice(section, 'dash', value => {
    chosen.isDashed = value === 'true'
    update()
  })

  editor.selection.deselectAll()
  editor.history.clear()
  update()

  // a little off, so the snap is visible
  const stops = [
    { x: 547, y: 57 },
    { x: 306, y: 297 },
    { x: 540, y: 297 }
  ]
  let index = 0

  moveByHand(section, editor, () => {
    const target = stops[index++ % stops.length]
    const half = photo.width / 2

    return [
      {
        from: { x: card.x() + half, y: card.y() + half },
        to: { x: target.x + half, y: target.y + half }
      }
    ]
  })
}
