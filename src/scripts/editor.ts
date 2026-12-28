import { ImageModel, LabelModel, TextModel } from 'pikaso'

import { designs } from '../designs'
import {
  connectButtons,
  createBoard,
  enableSnapping,
  loadFonts,
  whenNear
} from './board'
import { DemoCursor } from './demo-cursor'

import type { ShapeModel } from 'pikaso'

import type { Design } from '../designs'

/**
 * Starts the editor of the home page. Its panels are plain HTML
 *
 * @param root The element around the board and the panels
 */
export async function startEditor(root: HTMLElement) {
  const find = <T extends HTMLElement>(selector: string) =>
    root.querySelector<T>(selector)!

  await loadFonts()

  const stage = find('[data-board]')
  let design = designs[0]
  const editor = createBoard(stage, design)

  // loading a design gives the editor a new selection and history,
  // so both are read again each time
  const eachSelected = (action: (shape: ShapeModel) => void) => () =>
    editor.selection.list.forEach(action)

  const open = async (id: string) => {
    design = designs.find(item => item.id === id) ?? design

    editor.selection.deselectAll()
    await editor.load(design.json)
    editor.history.clear()
    resize(design)
    update()
  }

  // each design has its own size, and the page gives the board its shape
  const resize = ({ width, height }: Design) => {
    const { container } = editor.board

    stage.style.setProperty('--width', String(width))
    stage.style.setProperty('--height', String(height))
    container?.style.setProperty('width', `${width}px`)
    container?.style.setProperty('height', `${height}px`)
    editor.board.rescale()
  }

  const setColor = (fill: string) =>
    editor.selection.list.forEach(shape => {
      if (shape instanceof LabelModel) {
        shape.updateTag({ fill })
      } else if (shape instanceof TextModel) {
        shape.updateStyle({ fill })
      } else {
        shape.update({ fill, fillPriority: 'color' })
      }
    })

  const toggleStyle = (name: 'bold' | 'italic' | 'underline') =>
    eachSelected(shape => {
      if (shape instanceof TextModel || shape instanceof LabelModel) {
        shape.toggleStyle(name)
      }
    })

  const update = () => {
    const { list } = editor.selection
    const [shape] = list
    const step = editor.history.getStep()
    const isImage = list.length === 1 && shape instanceof ImageModel

    const visible: Record<string, boolean> = {
      none: list.length === 0,
      any: list.length > 0,
      image: isImage,
      color: list.length > 0 && !(shape instanceof ImageModel),
      text: list.some(
        item => item instanceof TextModel || item instanceof LabelModel
      )
    }

    root.querySelectorAll<HTMLElement>('[data-for]').forEach(element => {
      element.hidden = !visible[element.dataset.for ?? '']
    })

    find('[data-chosen]').textContent =
      list.length > 1
        ? `${list.length} layers`
        : shape
          ? getName(shape)
          : 'Settings'

    find<HTMLButtonElement>('[data-do=undo]').disabled = step < 0
    find<HTMLButtonElement>('[data-do=redo]').disabled =
      step >= editor.history.getList().length - 1
    find('[data-do=crop]').textContent =
      isImage && shape.isCropping ? 'Done' : 'Crop'

    find('[data-colors]').replaceChildren(...design.colors.map(createDot))
    find('[data-layers]').replaceChildren(
      ...[...editor.board.activeShapes]
        .sort((one, other) => other.node.zIndex() - one.node.zIndex())
        .map(createLayer)
    )

    root
      .querySelectorAll<HTMLElement>('[data-design]')
      .forEach(button =>
        button.setAttribute(
          'aria-pressed',
          String(button.dataset.design === design.id)
        )
      )
  }

  const createDot = (color: string) => {
    const button = document.createElement('button')

    button.className = 'dot'
    button.dataset.color = color
    button.style.setProperty('--color', color)
    button.setAttribute('aria-label', `Use the color ${color}`)
    button.addEventListener('click', () => setColor(color))

    return button
  }

  const createLayer = (shape: ShapeModel) => {
    const row = document.createElement('li')
    const button = document.createElement('button')

    const isSelected = editor.selection.list.includes(shape)

    button.textContent = getName(shape)
    button.setAttribute('aria-pressed', String(isSelected))
    button.addEventListener('click', () =>
      isSelected ? shape.deselect() : shape.select()
    )
    row.append(button)

    return row
  }

  connectButtons(root, {
    undo: () => editor.undo(),
    redo: () => editor.redo(),
    bold: toggleStyle('bold'),
    italic: toggleStyle('italic'),
    underline: toggleStyle('underline'),
    crop: () => {
      const [shape] = editor.selection.list

      if (shape instanceof ImageModel) {
        shape.isCropping ? shape.stopCropping() : shape.startCropping()
        update()
      }
    },
    gray: eachSelected(shape =>
      shape.filters.length > 0
        ? shape.removeFilter({ name: 'Grayscale' })
        : shape.addFilter({ name: 'Grayscale' })
    ),
    flip: () => editor.flip.horizontal(editor.selection.list),
    duplicate: () => editor.selection.duplicate(),
    front: () => editor.selection.bringToFront(),
    delete: () => editor.selection.delete(),
    open: button => open(button.dataset.design ?? ''),
    save: () => {
      const link = document.createElement('a')

      editor.selection.deselectAll()
      link.download = `${design.id}.png`
      link.href = editor.export.toImage({ pixelRatio: 2 })
      link.click()
    }
  })

  editor.on(
    ['selection:change', 'history:create', 'history:undo', 'history:redo'],
    update
  )

  await open(design.id)
  enableSnapping(editor)
  stage.setAttribute('data-ready', '')

  const demo = new DemoCursor(root, editor)

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    whenNear(stage, () => demo.play(), { margin: '0px', threshold: 0.3 })
  }

  return { editor, demo }
}

function getName({ node, type }: ShapeModel) {
  const name = node.id() || type

  return name[0].toUpperCase() + name.slice(1)
}
