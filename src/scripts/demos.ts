import { ImageModel } from 'pikaso'

import {
  connectButtons,
  createBoard,
  enableSnapping,
  loadFonts,
  whenNear
} from './board'

import type { TextModel } from 'pikaso'

const font = { fontFamily: 'Gabarito', fontStyle: '800' }

async function startCropDemo(root: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: 800, height: 533 })

  const photo = (await editor.shapes.image.insert('/images/surf.webp', {
    x: 0,
    y: 0,
    width: 800,
    height: 533
  })) as ImageModel

  photo.crop({ x: 250, y: 50, width: 330, height: 330 })
  editor.history.clear()

  connectButtons(root, {
    crop: () => {
      photo.isCropping ? photo.stopCropping() : photo.startCropping()
    },
    gray: () => {
      photo.filters.length > 0
        ? photo.removeFilter({ name: 'Grayscale' })
        : photo.addFilter({ name: 'Grayscale' })
    },
    flip: () => photo.flipX(),
    undo: () => editor.undo()
  })

  return () => photo.startCropping()
}

async function startTextDemo(root: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: 560, height: 520 })
  const { shapes, history } = editor

  const write = (text: string, y: number, fontSize: number, align = 'left') =>
    shapes.text.insert({
      text,
      align,
      fontSize,
      x: 44,
      y,
      width: 472,
      fontFamily: 'Gilda',
      lineHeight: 1.12,
      fill: '#3b2415'
    }) as TextModel

  editor.board.background.fill('#f6ead6')

  const title = write('Fresh pasta, made at six every morning.', 48, 66)
  const range = { start: 13, end: 24 }

  title.updateStyle({ fill: '#c2391b' }, range)
  title.toggleStyle('italic', range)

  write('Tagliatelle, ragù and parmesan', 376, 27)
  write('14', 376, 27, 'right')
  write('Ravioli, ricotta and lemon', 426, 27)
  write('13', 426, 27, 'right')

  editor.selection.deselectAll()
  history.clear()

  connectButtons(root, {
    bold: () => title.toggleStyle('bold'),
    italic: () => title.toggleStyle('italic'),
    underline: () => title.toggleStyle('underline'),
    undo: () => editor.undo()
  })

  return () => title.select()
}

async function startBlockDemo(_: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: 680, height: 470 })
  const { shapes, board } = editor

  const insertCard = async (
    { x, y }: { x: number; y: number },
    title: string,
    price: string,
    crop: { x: number; y: number; width: number; height: number }
  ) => {
    const card = shapes.rect.insert({
      x,
      y,
      width: 280,
      height: 330,
      cornerRadius: 16,
      fill: '#fff8ea'
    })
    const photo = await shapes.image.insert('/images/pizza.webp', {
      x: x + 40,
      y: y + 22,
      width: 200,
      height: 200,
      cornerRadius: 100,
      crop
    })

    return board.groups.attach(
      [
        card,
        photo,
        shapes.text.insert({
          ...font,
          text: title,
          x: x + 24,
          y: y + 242,
          fontSize: 31,
          fill: '#2a033a'
        }),
        shapes.text.insert({
          ...font,
          text: price,
          x: x + 24,
          y: y + 280,
          fontSize: 26,
          fill: '#e8341c'
        })
      ],
      title
    )
  }

  enableSnapping(editor)
  board.background.fill('#0f7a4f')

  await insertCard({ x: 44, y: 70 }, 'Whole pizza', '€12', {
    x: 73,
    y: 72,
    width: 815,
    height: 815
  })
  await insertCard({ x: 352, y: 98 }, 'By the slice', '€4', {
    x: 350,
    y: 316,
    width: 316,
    height: 316
  })

  editor.selection.deselectAll()
  editor.history.clear()

  return () => board.groups.find('By the slice')?.container.select()
}

const demos: Record<
  string,
  (root: HTMLElement, stage: HTMLElement) => Promise<() => unknown>
> = {
  crop: startCropDemo,
  text: startTextDemo,
  block: startBlockDemo
}

export async function startDemo(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-board]')!

  await loadFonts()

  const enter = await demos[root.dataset.demo ?? ''](root, stage)

  stage.setAttribute('data-ready', '')
  whenNear(stage, enter, { margin: '0px', threshold: 0.5 })
}
