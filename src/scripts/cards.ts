import Pikaso from 'pikaso'

import { loadFonts } from './board'

const LOGO =
  'M593.3 0H253.2C114.2 0 0 112.9 0 251.9v694.9C0 1085.8 114.2 1200 253.2 1200h41V469.1C294.3 261.8 415.9 83.1 593.3 0zM858.9 93.1c-15-1.2-31-2.5-46-2.5-208.4 0-378.4 170-378.4 378.5v394.7H813c213.4 0 387.2-173.7 387.2-387.2C1199 280.4 1051.2 116.6 858.9 93.1z'

/**
 * Draws the pictures that chats and social networks show for a link,
 * one for each title
 */
export async function printCards(titles: string[]) {
  await loadFonts()

  const container = document.createElement('div')

  container.style.cssText = 'width:1200px;height:630px'
  document.body.append(container)

  const editor = new Pikaso({ container, width: 1200, height: 630 })
  const { shapes, board } = editor
  const font = { fontFamily: 'Gabarito', fontStyle: '800', fill: '#fff' }
  const poster = { x: 782, y: 74, width: 386, height: 482, rotation: 4 }

  board.background.fill('#2a033a')

  shapes.svg.insert({
    data: LOGO,
    x: 72,
    y: 64,
    scaleX: 0.04,
    scaleY: 0.04,
    fill: '#fff'
  })
  shapes.text.insert({ ...font, text: 'Pikaso', x: 134, y: 64, fontSize: 48 })
  shapes.text.insert({
    ...font,
    id: 'title',
    text: 'Title',
    x: 72,
    y: 176,
    width: 650,
    height: 330,
    lineHeight: 1,
    letterSpacing: -2,
    verticalAlign: 'bottom',
    maxFontSize: 124,
    minFontSize: 40
  })
  shapes.text.insert({
    ...font,
    text: 'pikaso.app',
    x: 72,
    y: 540,
    fontSize: 30,
    fontStyle: '600',
    fill: '#cfbdd8'
  })

  const image = await shapes.image.insert('/designs/listing.webp', poster)

  image.select()

  const { transformer } = editor.selection
  const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(
    name => transformer.findOne(`.${name}`)!.getAbsolutePosition()
  )

  editor.selection.deselectAll()

  // the handles of a selection are never exported, so they are drawn here
  shapes.rect.insert({ ...poster, stroke: '#6ea8ff', strokeWidth: 4 })
  corners.forEach(({ x, y }) =>
    shapes.circle.insert({
      x,
      y,
      radius: 11,
      fill: '#fff',
      stroke: '#6ea8ff',
      strokeWidth: 4
    })
  )

  const cards: string[] = []

  for (const title of titles) {
    await editor.fillTemplate({ title })
    cards.push(editor.export.toImage({ mimeType: 'image/jpeg', quality: 0.95 }))
  }

  return cards
}
