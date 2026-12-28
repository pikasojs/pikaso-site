import { createBoard } from '../board'
import { onUse } from '../hand'
import { connectChoice, connectSlider, showCode } from './controls'

const dark = '#2a033a'

const phrases = [
  'Is it Friday yet?',
  'Five more minutes.',
  'I heard the fridge.\nI was asleep. I still heard it.'
]

const wait = (time: number) =>
  new Promise<void>(resolve => setTimeout(resolve, time))

/**
 * Types one phrase after the other until somebody uses the section
 */
async function typeByItself(
  section: HTMLElement,
  stage: HTMLElement,
  say: (text: string) => void
) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  const stopped = new AbortController()
  const { signal } = stopped
  let isVisible = false
  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting
  })

  observer.observe(stage)
  signal.addEventListener('abort', () => observer.disconnect())
  onUse(section, () => stopped.abort(), signal)

  for (let index = 1; !signal.aborted; index++) {
    const phrase = phrases[index % phrases.length]

    await wait(2200)

    for (let length = 1; length <= phrase.length && !signal.aborted;) {
      if (isVisible && !document.hidden) {
        say(phrase.slice(0, length))
        length += 1
      }

      await wait(55)
    }
  }
}

export async function startLabels(section: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: 800, height: 720 })
  const chosen = { fill: '#ffffff', pointer: 'down', corners: 26, letters: 54 }

  await editor.loadFromUrl('/images/puppy.webp', { size: 'cover' })

  const label = editor.shapes.label.insert({
    container: { x: 400, y: 268 },
    tag: {
      fill: chosen.fill,
      cornerRadius: chosen.corners,
      pointerDirection: chosen.pointer,
      pointerWidth: 34,
      pointerHeight: 28
    },
    text: {
      text: phrases[0],
      fontFamily: 'Gabarito',
      fontStyle: '700',
      fontSize: chosen.letters,
      padding: 26,
      fill: dark
    }
  })

  const words = section.querySelector<HTMLInputElement>('input[name=words]')!

  const update = () => {
    const { fill, pointer, corners, letters } = chosen

    showCode(
      section,
      [
        'label.updateTag({',
        `  fill: '${fill}',`,
        `  cornerRadius: ${corners},`,
        `  pointerDirection: '${pointer}'`,
        '})',
        '',
        'label.updateText({',
        `  text: '${label.textNode.text().replaceAll('\n', '\\n').replaceAll("'", '’')}',`,
        `  fontSize: ${letters}`,
        '})'
      ].join('\n')
    )
  }

  const say = (text: string) => {
    label.updateText({ text })
    words.value = text.replaceAll('\n', ' ')
    update()
  }

  connectChoice(section, 'color', fill => {
    chosen.fill = fill
    label.updateTag({ fill })
    label.updateText({ fill: fill === dark ? '#ffffff' : dark })
    update()
  })
  connectChoice(section, 'pointer', pointer => {
    chosen.pointer = pointer

    // the pointer is the origin of a label, so the box would jump
    const before = label.node.getClientRect()

    label.updateTag({ pointerDirection: pointer })

    const after = label.node.getClientRect()

    label.update({
      x: label.x() + before.x - after.x + (before.width - after.width) / 2,
      y: label.y() + before.y - after.y
    })
    update()
  })
  connectSlider(section, 'corners', corners => {
    chosen.corners = corners
    label.updateTag({ cornerRadius: corners })
    update()
  })
  connectSlider(section, 'letters', letters => {
    chosen.letters = letters
    label.updateText({ fontSize: letters })
    update()
  })
  words.addEventListener('input', () => {
    label.updateText({ text: words.value || ' ' })
    update()
  })
  editor.on('text:editend', () => {
    if (!label.isDeleted) {
      say(label.textNode.text())
    }
  })

  say(phrases[0])
  editor.history.clear()

  typeByItself(section, stage, say)
}
