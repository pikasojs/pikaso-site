import Pikaso from 'pikaso'

import type { Settings } from 'pikaso'

interface BoardOptions {
  width: number
  height: number
  settings?: Partial<Settings>
}

/**
 * The editors of the page, each with the end of its listeners
 */
const editors = new Map<Pikaso, AbortController>()

/**
 * The fonts that the designs draw with. A canvas doesn't load fonts by itself
 */
const FONTS = [
  '400 40px Gabarito',
  '700 40px Gabarito',
  '800 40px Gabarito',
  '900 40px Gabarito',
  '700 40px Syne',
  '800 40px Syne',
  '400 40px League',
  '400 40px Gochi',
  '400 40px Gilda',
  '600 40px Hanken',
  '800 40px Hanken'
]

export function loadFonts() {
  return Promise.all(FONTS.map(font => document.fonts.load(font)))
}

/**
 * Runs the action once the element comes close to the screen
 */
export function whenNear(
  element: Element,
  action: () => void,
  { margin = '400px', threshold = 0 } = {}
) {
  const observer = new IntersectionObserver(
    entries => {
      if (entries.some(({ isIntersecting }) => isIntersecting)) {
        observer.disconnect()
        action()
      }
    },
    { rootMargin: margin, threshold }
  )

  observer.observe(element)
}

/**
 * Turns the keyboard shortcuts of an editor on or off
 */
function listen(editor: Pikaso, enabled: boolean) {
  const { selection, history } = editor.board.settings

  if (selection?.keyboard) {
    selection.keyboard = { ...selection.keyboard, enabled }
  }

  if (history?.keyboard) {
    history.keyboard = { ...history.keyboard, enabled }
  }
}

/**
 * Gives the keyboard to one editor. The others drop their selection,
 * so a key never changes two boards of a page
 */
export function activate(editor: Pikaso) {
  ;[...editors.keys()].forEach(other => {
    listen(other, other === editor)

    if (other !== editor && other.selection.isVisible) {
      other.selection.deselectAll()
    }
  })
}

/**
 * Lets a board wait for a tap on a touch screen,
 * so a finger can scroll the page past it
 */
function waitForTap(
  element: HTMLElement,
  container: HTMLElement,
  signal: AbortSignal
) {
  const setAsleep = (asleep: boolean) => {
    container.style.pointerEvents = asleep ? 'none' : ''
    element.toggleAttribute('data-asleep', asleep)
  }

  setAsleep(true)
  element.addEventListener('click', () => setAsleep(false), { signal })
  document.addEventListener(
    'pointerdown',
    ({ target }) => {
      const isOutside =
        target instanceof Element &&
        !element.contains(target) &&
        !target.closest('button')

      if (isOutside) {
        setAsleep(true)
      }
    },
    { signal }
  )
}

/**
 * Creates an editor that fills the width of an element
 */
export function createBoard(
  element: HTMLElement,
  { width, height, settings }: BoardOptions
) {
  const container = document.createElement('div')

  // a board only shrinks to its container, so it is scaled from the outside
  const scale = () => {
    container.style.transform = `scale(${element.clientWidth / container.offsetWidth})`
  }

  container.style.cssText = `position:absolute;left:0;top:0;width:${width}px;height:${height}px;transform-origin:0 0`
  element.append(container)
  scale()

  const editor = new Pikaso({
    container,
    width,
    height,
    transformer: { borderStroke: '#1a73f0' },
    ...settings
  })

  const listeners = new AbortController()
  const { signal } = listeners

  editors.set(editor, listeners)
  listen(editor, false)
  element.addEventListener('pointerdown', () => activate(editor), {
    capture: true,
    signal
  })

  const observer = new ResizeObserver(() => {
    scale()
    editor.board.draw()
  })

  observer.observe(element)
  observer.observe(container)
  signal.addEventListener('abort', () => {
    observer.disconnect()
    container.remove()
  })

  if (matchMedia('(pointer: coarse)').matches) {
    waitForTap(element, container, signal)
  }

  return editor
}

/**
 * Takes an editor off the page
 */
export function removeBoard(editor: Pikaso) {
  editors.get(editor)?.abort()
  editors.delete(editor)
  editor.destroy()
}

export function enableSnapping(editor: Pikaso) {
  editor.snapGrid.enable()
  editor.snapGrid.setOptions({
    stroke: '#1a73f0',
    strokeWidth: 1.5,
    dash: [5, 5]
  })
}

/**
 * Connects the buttons with a `data-do` attribute to their actions.
 * They don't take the focus, so a text stays in edit while it gets a style
 */
export function connectButtons(
  root: Element,
  actions: Record<string, (button: HTMLButtonElement) => void>
) {
  root.addEventListener('mousedown', event => {
    if (event.target instanceof Element && event.target.closest('button')) {
      event.preventDefault()
    }
  })

  root
    .querySelectorAll<HTMLButtonElement>('button[data-do]')
    .forEach(button => {
      button.addEventListener('click', () => {
        actions[button.dataset.do ?? '']?.(button)
      })
    })
}
