import {
  activate,
  createBoard,
  loadFonts,
  removeBoard,
  whenNear
} from './board'

import type Pikaso from 'pikaso'
import type { Settings } from 'pikaso'

/**
 * A button below an example. The docs show the code of `run`, which also gets
 * what the example returns
 */
export interface Action<Shape = unknown> {
  label: string
  run: (editor: Pikaso, shape: Shape) => unknown

  /**
   * Whether the button is on, for a mode that the board stays in
   */
  isOn?: (editor: Pikaso) => boolean

  /**
   * Whether the action can do something now
   */
  isEnabled?: (editor: Pikaso) => boolean
}

interface Example {
  default: (editor: Pikaso) => unknown
  actions?: Action[]
  settings?: Settings
}

const examples = import.meta.glob<Example>('../examples/*.ts')

async function startExample(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-board]')!
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-action]')]
  const calls = root.querySelectorAll<HTMLElement>('.calls > *')
  const error = root.querySelector<HTMLElement>('[data-error]')!
  const { example, width, height } = root.dataset

  const [{ default: run, actions = [], settings }] = await Promise.all([
    examples[`../examples/${example}.ts`](),
    loadFonts()
  ])

  let shape: unknown

  const createEditor = async () => {
    const editor = createBoard(stage, {
      width: Number(width),
      height: Number(height),
      settings
    })

    shape = await run(editor)

    // an undo goes back to this picture and not to an empty board
    editor.history.clear()
    editor.on('*', () => update())

    return editor
  }

  const show = (selector: string) =>
    calls.forEach(call => {
      call.hidden = !call.matches(selector)
    })

  let editor = await createEditor()

  const tools: Record<string, () => unknown> = {
    undo: () => editor.undo(),
    redo: () => editor.redo(),
    reset: async () => {
      removeBoard(editor)
      editor = await createEditor()
      show('[data-hint]')
      buttons.forEach(button => button.removeAttribute('data-current'))
    }
  }

  const canUse: Record<string, () => boolean> = {
    undo: () => editor.history.getStep() >= 0,
    redo: () => editor.history.getStep() < editor.history.getList().length - 1,
    reset: () => true
  }

  const update = () => {
    buttons.forEach((button, index) => {
      const { isOn, isEnabled } = actions[index]

      button.disabled = isEnabled?.(editor) === false

      if (isOn) {
        button.setAttribute('aria-pressed', String(isOn(editor)))
      }
    })

    root.querySelectorAll<HTMLButtonElement>('[data-tool]').forEach(button => {
      button.disabled = !canUse[button.dataset.tool!]()
    })
  }

  const press = async (action: () => unknown) => {
    // an animation or a photo of the last click is still on its way
    if (root.hasAttribute('data-busy')) {
      return
    }

    root.setAttribute('data-busy', '')
    error.hidden = true
    activate(editor)

    try {
      await action()
    } catch (reason) {
      error.textContent = String(reason)
      error.hidden = false
    }

    root.removeAttribute('data-busy')
    update()
  }

  // a press would take the focus, and end the edit of a text
  root.addEventListener('mousedown', event => {
    if (event.target instanceof Element && event.target.closest('.bar')) {
      event.preventDefault()
    }
  })

  buttons.forEach((button, index) =>
    button.addEventListener('click', () =>
      press(() => {
        show(`[data-call="${index}"]`)
        buttons.forEach(other =>
          other.toggleAttribute('data-current', other === button)
        )

        return actions[index].run(editor, shape)
      })
    )
  )

  root.querySelectorAll<HTMLElement>('[data-tool]').forEach(button => {
    button.addEventListener('click', () => press(tools[button.dataset.tool!]))
  })

  update()
  stage.setAttribute('data-ready', '')
}

document
  .querySelectorAll<HTMLElement>('[data-example]')
  .forEach(root => whenNear(root, () => startExample(root)))
