import type { Pikaso } from 'pikaso'

interface Point {
  x: number
  y: number
}

interface Move {
  from: Point
  to: Point
}

const CURSOR =
  '<svg class="hand" width="24" height="26" viewBox="0 0 24 26" aria-hidden="true"><path d="M2 2l19 9-8.500 2.500L8 22z" fill="#1d0129" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>'

/**
 * Runs the action once somebody uses a section. A finger that only scrolls
 * past it doesn't count
 */
export function onUse(
  section: HTMLElement,
  action: () => void,
  signal: AbortSignal
) {
  let place = ''

  section.addEventListener(
    'pointermove',
    ({ isTrusted, pointerType, screenX, screenY }) => {
      if (!isTrusted || pointerType !== 'mouse') {
        return
      }

      // the page also scrolls under a mouse that stands still
      const before = place

      place = `${screenX},${screenY}`

      if (before && before !== place) {
        action()
      }
    },
    { signal }
  )
  section.addEventListener(
    'pointerdown',
    ({ target }) => {
      if (
        target instanceof Element &&
        target.closest('[data-board], .controls')
      ) {
        action()
      }
    },
    { signal, capture: true }
  )
  section.addEventListener('focusin', action, { signal })
}

const wait = (time: number) =>
  new Promise<void>(resolve => setTimeout(resolve, time))

/**
 * Konva drags with every move of the mouse on the page. While a script drags,
 * the real mouse has to be left out, or the shape would jump to it
 *
 * @returns The function that lets the mouse in again
 */
function holdMouse() {
  const hold = (event: Event) => {
    if (event.isTrusted) {
      event.stopImmediatePropagation()
    }
  }

  window.addEventListener('mousemove', hold, true)

  return () => window.removeEventListener('mousemove', hold, true)
}

// one drag at a time on the whole page, for the same reason
let isBusy = false

/**
 * Repeats the moves on a board until somebody uses the section
 *
 * @param getMoves Returns the moves in the pixels of the board
 */
export async function moveByHand(
  section: HTMLElement,
  editor: Pikaso,
  getMoves: () => Move[]
) {
  const board = section.querySelector<HTMLElement>('[data-board]')!
  const stopped = new AbortController()
  const { signal } = stopped
  let isVisible = false
  let drop: (() => void) | undefined

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  board.insertAdjacentHTML('beforeend', CURSOR)

  const cursor = board.querySelector<SVGElement>('.hand')!
  const observer = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting
    },
    { threshold: 0.6 }
  )

  observer.observe(board)

  // the shape is dropped before a click arrives, because Konva would end
  // the drag of the visitor together with this one
  const dropEarly = (event: Event) => {
    if (event.isTrusted) {
      drop?.()
    }
  }

  const stop = () => {
    drop?.()
    stopped.abort()
    observer.disconnect()
    cursor.remove()
  }

  onUse(section, stop, signal)
  window.addEventListener('pointerdown', dropEarly, { signal, capture: true })

  const send = (type: string, { x, y }: Point) => {
    const { stage } = editor.board
    const box = stage.content.getBoundingClientRect()
    const scale = box.width / stage.width()

    cursor.style.translate = `${x * scale}px ${y * scale}px`
    stage.content.dispatchEvent(
      new MouseEvent(type, {
        clientX: box.left + x * scale,
        clientY: box.top + y * scale,
        buttons: type === 'mouseup' ? 0 : 1,
        bubbles: true
      })
    )
  }

  const drag = async ({ from, to }: Move) => {
    const release = holdMouse()
    const start = performance.now()
    let position = from

    isBusy = true
    drop = () => {
      drop = undefined
      send('mouseup', position)
      release()
      isBusy = false
    }

    send('mousemove', from)
    send('mousedown', from)

    for (let part = 0; part < 1;) {
      await new Promise(requestAnimationFrame)

      if (!drop) {
        return
      }

      part = Math.min(1, (performance.now() - start) / 1500)

      const eased = part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2

      position = {
        x: from.x + (to.x - from.x) * eased,
        y: from.y + (to.y - from.y) * eased
      }
      send('mousemove', position)
    }

    await wait(900)
    drop?.()
  }

  while (!signal.aborted) {
    if (!isVisible || document.hidden || isBusy) {
      await wait(200)
      continue
    }

    for (const move of getMoves()) {
      if (!signal.aborted) {
        await drag(move)
        await wait(700)
      }
    }
  }
}
