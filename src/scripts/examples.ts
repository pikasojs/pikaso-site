import { createBoard, loadFonts, whenNear } from './board'

import type Pikaso from 'pikaso'

/**
 * A call that a button below an example runs
 */
export type Action = (editor: Pikaso) => unknown

interface Example {
  default: (editor: Pikaso) => unknown
  actions?: Action[]
}

const examples = import.meta.glob<Example>('../examples/*.ts')

export async function startExample(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-board]')!
  const { example, width, height } = root.dataset

  const [{ default: run, actions = [] }] = await Promise.all([
    examples[`../examples/${example}.ts`](),
    loadFonts()
  ])

  const editor = createBoard(stage, {
    width: Number(width),
    height: Number(height)
  })

  await run(editor)

  root
    .querySelectorAll<HTMLButtonElement>('button[data-action]')
    .forEach(button => {
      // the click would deselect the shapes that the action is for
      button.addEventListener('mousedown', event => event.preventDefault())
      button.addEventListener('click', () =>
        actions[Number(button.dataset.action)](editor)
      )
      button.disabled = false
    })

  stage.setAttribute('data-ready', '')
}

document
  .querySelectorAll<HTMLElement>('[data-example]')
  .forEach(root => whenNear(root, () => startExample(root)))
