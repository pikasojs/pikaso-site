import { createBoard } from '../board'
import { moveByHand } from '../hand'
import { connectChoice, showCode } from './controls'

import type { Settings } from 'pikaso'

const looks: Record<string, NonNullable<Settings['measurement']>> = {
  yellow: {
    margin: 20,
    background: { fill: '#ffe03b', cornerRadius: 6 },
    text: { fill: '#2a033a', fontSize: 24, padding: 10 }
  },
  dark: {
    margin: 20,
    background: { fill: '#1d0129', cornerRadius: 6 },
    text: { fill: '#ffffff', fontSize: 24, padding: 10 }
  },
  pill: {
    margin: 26,
    background: { fill: '#ffffff', cornerRadius: 30 },
    text: { fill: '#1450f5', fontSize: 24, padding: 12 }
  }
}

const getCode = ({ margin, background, text }: (typeof looks)[string]) =>
  [
    'new Pikaso({',
    '  container,',
    '  measurement: {',
    `    margin: ${margin},`,
    `    background: { fill: '${background?.fill}', cornerRadius: ${background?.cornerRadius} },`,
    `    text: { fill: '${text?.fill}', fontSize: ${text?.fontSize}, padding: ${text?.padding} }`,
    '  }',
    '})'
  ].join('\n')

export async function startSize(section: HTMLElement, stage: HTMLElement) {
  const measurement = {
    ...looks.yellow,
    text: { ...looks.yellow.text, fontFamily: 'Hanken', fontStyle: '800' }
  }
  const editor = createBoard(stage, {
    width: 800,
    height: 560,
    settings: { measurement }
  })

  await editor.shapes.image.insert('/images/villa.webp', {
    id: 'photo',
    x: 90,
    y: 60,
    width: 420,
    height: 280,
    cornerRadius: 10
  })

  const getPhoto = () =>
    editor.board.activeShapes.find(({ node }) => node.id() === 'photo')

  connectChoice(section, 'look', async name => {
    const look = looks[name]

    editor.board.settings.measurement = {
      ...look,
      text: { ...look.text, fontFamily: 'Hanken', fontStyle: '800' }
    }
    showCode(section, getCode(look))

    // the tag is made together with the board
    editor.selection.deselectAll()
    await editor.load(editor.export.toJson())
    getPhoto()?.select()
  })

  section.querySelectorAll<HTMLButtonElement>('[data-draw]').forEach(button => {
    button.addEventListener('mousedown', event => event.preventDefault())
    button.addEventListener('click', () => {
      const config = { fill: '#ffffff33', stroke: '#ffffff', strokeWidth: 3 }
      const { rect, circle, triangle } = editor.shapes

      editor.selection.deselectAll()

      if (button.dataset.draw === 'rect') {
        rect.draw(config)
      } else if (button.dataset.draw === 'circle') {
        circle.draw(config)
      } else {
        triangle.draw(config)
      }
    })
  })

  showCode(section, getCode(looks.yellow))
  editor.history.clear()
  getPhoto()?.select()

  const widths = [600, 300, 420]
  let index = 0

  moveByHand(section, editor, () => {
    const photo = getPhoto()

    if (!photo) {
      return []
    }

    const { x, y, width, height } = photo.node.getClientRect()
    const target = widths[index++ % widths.length]

    return [
      {
        from: { x: x + width, y: y + height },
        to: { x: x + target, y: y + (target * height) / width }
      }
    ]
  })
}
