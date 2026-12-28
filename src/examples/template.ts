import type Pikaso from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  const font = { fontFamily: 'League', fill: '#ffe45c' }

  editor.board.background.fill('#2a033a')

  await editor.shapes.image.insert('/images/singer.webp', {
    id: 'photo',
    x: 420,
    y: 0,
    width: 300,
    height: 320,
    crop: { x: 240, y: 0, width: 600, height: 640 }
  })
  editor.shapes.text.insert({
    ...font,
    id: 'band',
    text: 'THE LATE TRAINS',
    x: 40,
    y: 36,
    width: 340,
    height: 170,
    maxFontSize: 90
  })
  editor.shapes.text.insert({
    ...font,
    id: 'city',
    text: 'Lisbon',
    x: 40,
    y: 236,
    width: 340,
    maxFontSize: 46
  })
}

export const actions: Action[] = [
  {
    label: 'Frankfurt',
    run: editor => editor.fillTemplate({ city: 'Frankfurt am Main' })
  },
  {
    label: 'Other band',
    run: editor => editor.fillTemplate({ band: 'NIGHT BUS', city: 'Oslo' })
  },
  {
    label: 'Other photo',
    run: editor => editor.fillTemplate({ photo: '/images/surf.webp' })
  },
  {
    label: 'Too long',
    run: editor =>
      editor.fillTemplate({
        band: 'THE EXTRAORDINARILY LATE TRAINS OF LISBON, PORTO, FARO AND EVERYWHERE ELSE'
      })
  }
]
