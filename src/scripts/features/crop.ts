import { createBoard } from '../board'
import { connectChoice, connectSlider, showCode } from './controls'

import type { CropperOptions } from 'pikaso'

const SIZE = 640

// twice the size on the page, for sharp screens
const PREVIEW = 192

const shapes: Record<
  string,
  { options: Partial<CropperOptions>; code: string }
> = {
  free: {
    options: { keepRatio: false, aspectRatio: 1.25, marginRatio: 1.3 },
    code: 'keepRatio: false'
  },
  square: {
    options: { aspectRatio: 1, marginRatio: 1.3 },
    code: 'aspectRatio: 1'
  },
  post: {
    options: { aspectRatio: 4 / 5, marginRatio: 1.5 },
    code: 'aspectRatio: 4 / 5'
  },
  story: {
    options: { aspectRatio: 9 / 16, marginRatio: 2 },
    code: 'aspectRatio: 9 / 16'
  },
  wide: {
    options: { aspectRatio: 16 / 9, marginRatio: 1.1 },
    code: 'aspectRatio: 16 / 9'
  },
  circle: {
    options: { circular: true, marginRatio: 1.4 },
    code: 'circular: true'
  }
}

export async function startCrop(section: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: SIZE, height: SIZE })
  const { cropper } = editor
  const canvas = section.querySelector<HTMLCanvasElement>('[data-result]')!
  const button = section.querySelector<HTMLButtonElement>('[data-crop]')!
  const chosen = { shape: 'post', isFixed: false, guides: 2, shade: 0.6 }
  let zoom = 1.5
  let border = 0

  await editor.loadFromUrl('/images/pug.webp', { size: 'cover' })

  const photo = new Image()

  photo.src = '/images/pug.webp'
  await photo.decode()

  const showResult = () => {
    const rect = cropper.getRect()

    if (!rect) {
      return
    }

    const density = photo.naturalWidth / SIZE
    const [x, y, width, height] = [rect.x, rect.y, rect.width, rect.height].map(
      value => Math.round(value * density)
    )

    const isRound = chosen.shape === 'circle'
    const scale = PREVIEW / Math.max(width, height)
    const context = canvas.getContext('2d')!

    canvas.width = width * scale
    canvas.height = height * scale
    canvas.style.borderRadius = isRound ? '50%' : ''
    context.imageSmoothingQuality = 'high'
    context.drawImage(
      photo,
      x,
      y,
      width,
      height,
      0,
      0,
      canvas.width,
      canvas.height
    )
    section.querySelector('[data-note]')!.textContent = isRound
      ? 'of the photo. The picture stays square, your app shows it round.'
      : 'of the photo are in the frame.'
    section.querySelector('[data-size]')!.textContent =
      `${width} × ${height} pixels`
  }

  // the board gets the shape of the crop, and its old one after a new start
  const resize = (width: number, height: number) => {
    const { container } = editor.board

    stage.style.setProperty('--width', String(width))
    stage.style.setProperty('--height', String(height))
    container?.style.setProperty('width', `${width}px`)
    container?.style.setProperty('height', `${height}px`)
    editor.board.rescale()
  }

  const start = (rect: Partial<CropperOptions> = {}) => {
    const { shape, isFixed, guides, shade } = chosen
    const { options, code } = shapes[shape]

    cropper.stop()

    if (editor.history.getStep() >= 0) {
      editor.history.jump(-1)
      resize(SIZE, SIZE)
    }

    cropper.start({
      ...options,
      ...rect,
      fixed: isFixed,
      guides: { show: guides > 0, count: guides },
      overlay: { color: '#1d0129', opacity: shade },
      transformer: { borderStroke: '#ffffff', borderDash: [] }
    } as Partial<CropperOptions>)

    // the frame that `getRect()` returns has the strokes of its lines in it
    border = shape === 'circle' ? 1.5 : guides > 0 ? 0.5 : 0

    if (isFixed) {
      cropper.zoom(zoom)
    }

    button.textContent = 'Crop'
    section.querySelector<HTMLElement>('[data-zoom]')!.hidden = !isFixed
    showCode(
      section,
      [
        'editor.cropper.start({',
        `  ${code},`,
        ...(isFixed ? ['  fixed: true,'] : []),
        guides > 0
          ? `  guides: { count: ${guides} },`
          : '  guides: { show: false },',
        `  overlay: { opacity: ${shade} }`,
        '})',
        ...(isFixed ? [`editor.cropper.zoom(${zoom})`] : []),
        '',
        'await editor.cropper.crop()'
      ].join('\n')
    )
    showResult()
  }

  // the look of the frame changes, the frame and the photo stay in place
  const restart = () => {
    const rect = cropper.getRect()

    if (!rect) {
      start()
      return
    }

    const { x, y, width, height } = rect

    if (chosen.isFixed) {
      start()
      cropper.setPosition({
        x: (SIZE - width * zoom) / 2 - x * zoom,
        y: (SIZE - height * zoom) / 2 - y * zoom
      })
      showResult()
    } else if (chosen.shape === 'circle') {
      start({
        x: x + width / 2,
        y: y + height / 2,
        radius: width / 2 - border
      })
    } else {
      start({
        x: x + border,
        y: y + border,
        width: width - border * 2,
        height: height - border * 2
      })
    }
  }

  connectChoice(section, 'shape', shape => {
    chosen.shape = shape
    start()
  })
  connectChoice(section, 'fixed', value => {
    chosen.isFixed = value === 'true'
    start()
  })
  connectChoice(section, 'guides', value => {
    chosen.guides = Number(value)
    restart()
  })
  connectSlider(section, 'shade', shade => {
    chosen.shade = shade
    restart()
  })
  connectSlider(section, 'zoom', value => {
    zoom = value

    if (cropper.isActive) {
      cropper.zoom(value)
      showResult()
    } else {
      start()
    }
  })

  button.addEventListener('click', async () => {
    if (!cropper.isActive) {
      start()
      return
    }

    await cropper.crop()
    resize(editor.board.stage.width(), editor.board.stage.height())
    button.textContent = 'Start again'
  })

  window.addEventListener('pointermove', ({ buttons }) => {
    if (buttons > 0) {
      requestAnimationFrame(showResult)
    }
  })

  editor.history.clear()
  start()
}
