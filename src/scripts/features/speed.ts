import { createBoard } from '../board'
import { connectChoice, showCode } from './controls'

const WIDTH = 1000
const HEIGHT = 640
const BACKGROUND = '#ff5c93'

// the numbers of the buttons, as columns and rows
const grids: Record<string, [number, number]> = {
  1000: [40, 25],
  4000: [80, 50],
  10000: [125, 80]
}

const nextFrame = () => new Promise(requestAnimationFrame)

/**
 * Reads the colors of a small picture of the burger, one for each dot
 */
function readColors(photo: HTMLImageElement, columns: number, rows: number) {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d', { willReadFrequently: true })!

  canvas.width = columns
  canvas.height = rows
  context.fillStyle = BACKGROUND
  context.fillRect(0, 0, columns, rows)
  context.imageSmoothingQuality = 'high'

  const height = rows * 0.9
  const width = (height * photo.naturalWidth) / photo.naturalHeight

  context.drawImage(
    photo,
    (columns - width) / 2,
    (rows - height) / 2,
    width,
    height
  )

  const { data } = context.getImageData(0, 0, columns, rows)

  return Array.from(
    { length: columns * rows },
    (_, index) => `rgb(${data.subarray(index * 4, index * 4 + 3).join(',')})`
  )
}

export async function startSpeed(section: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: WIDTH, height: HEIGHT })
  const scatter = section.querySelector<HTMLButtonElement>('[data-scatter]')!
  const undo = section.querySelector<HTMLButtonElement>('[data-undo]')!
  const burger = new Image()

  burger.src = '/images/burger.webp'
  await burger.decode()

  const show = (name: string, text: string) => {
    section.querySelector(`[data-time=${name}]`)!.textContent = text
  }

  // the canvas is drawn at once, so its time is a part of the result
  const measure = async (name: string, action: () => unknown) => {
    const start = performance.now()

    await action()
    editor.board.layer.draw()
    show(name, `${Math.max(1, Math.round(performance.now() - start))} ms`)
    await nextFrame()
  }

  const build = async (count: string) => {
    const [columns, rows] = grids[count]
    const [width, height] = [WIDTH / columns, HEIGHT / rows]
    const colors = readColors(burger, columns, rows)
    let json = ''

    showCode(
      section,
      [
        `// ${Number(count).toLocaleString('en')} times`,
        'editor.shapes.circle.insert({ x, y, radius, fill })',
        '',
        '// all of them in one step of the history',
        'editor.history.create(nodes, () =>',
        '  nodes.forEach(node => node.position(getPlace()))',
        ')',
        '',
        'editor.undo()'
      ].join('\n')
    )
    undo.disabled = true
    show('moved', '–')
    show('undone', '–')
    show('drag', '–')
    editor.reset()

    await measure('added', () =>
      colors.forEach((fill, index) =>
        editor.shapes.circle.insert({
          x: ((index % columns) + 0.5) * width,
          y: (Math.floor(index / columns) + 0.5) * height,
          radius: width * 0.44,
          fill
        })
      )
    )
    await measure('saved', () => {
      json = JSON.stringify(editor.export.toJson())
    })
    await measure('loaded', () => editor.load(json))
  }

  scatter.addEventListener('click', () => {
    const nodes = editor.board.activeShapes.map(({ node }) => node)

    editor.selection.deselectAll()
    measure('moved', () =>
      editor.history.create(nodes, () =>
        nodes.forEach(node =>
          node.position({
            x: Math.random() * WIDTH,
            y: Math.random() * HEIGHT
          })
        )
      )
    )
  })
  undo.addEventListener('click', () => {
    editor.selection.deselectAll()
    measure('undone', () => editor.undo())
  })
  editor.on(
    ['history:create', 'history:undo', 'history:redo', 'history:reset'],
    () => {
      undo.disabled = editor.history.getStep() < 0
    }
  )

  // shortcut: no marquee over many dots, when Pikaso drags thousands at once
  editor.on('selection:change', () => {
    if (editor.selection.list.length > 1000) {
      editor.selection.deselectAll()
    }
  })

  // the frames that the browser shows while a dot is dragged
  let isDragging = false

  editor.on('shape:dragstart', async () => {
    const start = performance.now()
    let frames = 0

    isDragging = true

    while (isDragging) {
      await nextFrame()
      frames += 1
      show(
        'drag',
        `${Math.round((frames * 1000) / (performance.now() - start))} frames a second`
      )
    }
  })
  editor.on('shape:dragend', () => {
    isDragging = false
  })

  // one after the other, also after fast clicks
  let building = Promise.resolve()

  connectChoice(section, 'count', count => {
    building = building.then(() => build(count))
  })

  // a phone needs a moment for thousands of shapes, so it starts with less
  const count = matchMedia('(max-width: 900px)').matches ? 1000 : 4000

  section.querySelector<HTMLButtonElement>(`[data-count='${count}']`)!.click()
  await building
}
