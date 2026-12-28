import { createBoard } from '../board'
import { connectChoice, showCode } from './controls'

const WIDTH = 640
const HEIGHT = 480

const getWeight = (bytes: number) =>
  bytes < 1e6
    ? `${Math.round(bytes / 1000)} kB`
    : `${(bytes / 1e6).toFixed(1)} MB`

export async function startData(section: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: WIDTH, height: HEIGHT })
  const find = <T extends HTMLElement>(selector: string) =>
    section.querySelector<T>(selector)!
  const json = find<HTMLTextAreaElement>('[data-json]')
  const error = find('[data-error]')
  const picture = find<HTMLImageElement>('[data-image]')
  const download = find<HTMLAnchorElement>('[data-download]')
  const chosen = { format: 'png', ratio: 2 }
  let timer = 0
  let turn = 0

  editor.board.background.fill('#1f9d8f')
  editor.shapes.circle.insert({ x: 470, y: 200, radius: 105, fill: '#ffd23f' })
  editor.shapes.rect.insert({
    x: 0,
    y: 300,
    width: WIDTH,
    height: 180,
    fill: '#0c4a6e'
  })
  editor.shapes.text.insert({
    text: 'Out of\noffice',
    x: 44,
    y: 48,
    fontSize: 104,
    lineHeight: 0.92,
    fontFamily: 'Gabarito',
    fontStyle: '800',
    fill: '#ffffff'
  })
  editor.shapes.label.insert({
    container: { x: 44, y: 352 },
    tag: { fill: '#ff6545', cornerRadius: 14 },
    text: {
      text: 'Back on Monday. Maybe.',
      fontSize: 34,
      padding: 18,
      fontFamily: 'Gabarito',
      fontStyle: '700',
      fill: '#1d0129'
    }
  })
  editor.history.clear()

  const showImage = async () => {
    const { format, ratio } = chosen
    const current = ++turn

    showCode(
      section,
      [
        '// save',
        'const design = editor.export.toJson()',
        '',
        '// load',
        'await editor.load(design)',
        '',
        '// export',
        'await editor.export.toBlob({',
        `  mimeType: 'image/${format}',`,
        `  pixelRatio: ${ratio}`,
        '})'
      ].join('\n')
    )

    const { width, height } = editor.board.getDimensions()
    const blob = await editor.export.toBlob({
      mimeType: `image/${format}`,
      pixelRatio: ratio,
      quality: 0.9
    })

    // a newer image is on its way
    if (current !== turn) {
      return
    }

    // a browser that can't make the format answers with a PNG
    const type = blob.type.replace('image/', '')

    URL.revokeObjectURL(picture.src)
    picture.src = URL.createObjectURL(blob)
    download.href = picture.src
    download.download = `out-of-office.${type}`
    find('[data-size]').textContent = `${width * ratio} × ${height * ratio}`
    find('[data-note]').textContent =
      `${type.toUpperCase()}, ${getWeight(blob.size)}`
  }

  const scrollTo = (line: number) => {
    const height = parseFloat(getComputedStyle(json).lineHeight)

    json.scrollTop = Math.max(0, line - 3) * height
  }

  const showWeight = () => {
    find('[data-weight]').textContent = getWeight(new Blob([json.value]).size)
  }

  // the first line that changed comes into view
  const showJson = () => {
    const before = json.value.split('\n')
    const lines = JSON.stringify(editor.export.toJson(), null, 2).split('\n')
    const changed = lines.findIndex((line, index) => line !== before[index])

    json.value = lines.join('\n')

    if (changed >= 0) {
      scrollTo(before.length > 1 ? changed : lines.indexOf('  "shapes": ['))
    }

    error.textContent = ''
    showWeight()
  }

  const load = async () => {
    try {
      await editor.load(json.value)
      error.textContent = ''
      await showImage()
    } catch (reason) {
      error.textContent = `The board stays as it was. ${reason instanceof Error ? reason.message : reason}`
    }
  }

  editor.on(['history:create', 'history:undo', 'history:redo'], () => {
    clearTimeout(timer)
    timer = window.setTimeout(() => {
      showJson()
      showImage()
    }, 80)
  })

  json.addEventListener('input', () => {
    showWeight()
    clearTimeout(timer)
    timer = window.setTimeout(load, 300)
  })
  find('[data-load]').addEventListener('click', load)
  find('[data-clear]').addEventListener('click', () => {
    clearTimeout(timer)
    editor.reset()
    showImage()
  })
  connectChoice(section, 'format', format => {
    chosen.format = format
    showImage()
  })
  connectChoice(section, 'ratio', ratio => {
    chosen.ratio = Number(ratio)
    showImage()
  })

  showJson()
  await showImage()
}
