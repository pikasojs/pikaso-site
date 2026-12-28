import { ImageModel, LabelModel, TextModel } from 'pikaso'

import { designs } from '../designs'
import { getIcon, getLayerIcon } from '../icons'
import {
  connectButtons,
  createBoard,
  enableSnapping,
  loadFonts,
  whenNear
} from './board'
import { DemoCursor } from './demo-cursor'
import { getStyle, isLine } from './shape-style'

import type { SelectedTextStyle, ShapeModel, TextStyleName } from 'pikaso'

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
  // the style of the letters that are selected while a text is edited
  let letters: SelectedTextStyle | undefined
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
      } else if (isLine(shape)) {
        shape.update({ stroke: fill })
      } else {
        shape.update({ fill, fillPriority: 'color' })
      }
    })

  const toggleStyle = (name: TextStyleName) =>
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

    const layers = editor.board.shapes
      .filter(({ isDeleted }) => !isDeleted)
      .sort((one, other) => other.node.zIndex() - one.node.zIndex())
    const isTop = list.length === 1 && shape === layers[0]
    const isBottom = list.length === 1 && shape === layers.at(-1)

    find<HTMLButtonElement>('[data-do=front]').disabled = isTop
    find<HTMLButtonElement>('[data-do=forward]').disabled = isTop
    find<HTMLButtonElement>('[data-do=back]').disabled = isBottom
    find<HTMLButtonElement>('[data-do=backward]').disabled = isBottom

    const style = shape && getStyle(shape, letters)

    setPressed('bold', style?.bold)
    setPressed('italic', style?.italic)
    setPressed('underline', style?.underline)
    setPressed('strikethrough', style?.strikethrough)
    setPressed('crop', isImage && shape.isCropping)
    find('[data-do=crop]').title =
      isImage && shape.isCropping ? 'Finish the crop' : 'Crop'
    setPressed('gray', isImage && shape.filters.length > 0)

    find('[data-colors]').replaceChildren(
      ...design.colors.map(color => createDot(color, color === style?.fill))
    )
    showLayers(layers)

    root
      .querySelectorAll<HTMLElement>('[data-design]')
      .forEach(button =>
        button.setAttribute(
          'aria-pressed',
          String(button.dataset.design === design.id)
        )
      )
  }

  const setPressed = (name: string, isPressed = false) =>
    find(`[data-do=${name}]`).setAttribute('aria-pressed', String(isPressed))

  // the rows are made again, so the focus moves to the same button of the list
  const showLayers = (layers: ShapeModel[]) => {
    const rows = find('[data-layers]')
    const getButtons = () => [...rows.querySelectorAll('button')]
    const focused = getButtons().findIndex(
      button => button === document.activeElement
    )

    rows.replaceChildren(...layers.map(createLayer))
    getButtons()[focused]?.focus()
  }

  const createDot = (color: string, isPressed: boolean) => {
    const button = document.createElement('button')

    button.className = 'dot'
    button.dataset.color = color
    button.style.setProperty('--color', color)
    button.setAttribute('aria-label', `Use the color ${color}`)
    button.setAttribute('aria-pressed', String(isPressed))
    button.addEventListener('click', () => setColor(color))

    return button
  }

  const createLayer = (shape: ShapeModel) => {
    const row = document.createElement('li')
    const button = document.createElement('button')
    const eye = document.createElement('button')
    const { isVisible } = shape
    const isSelected = editor.selection.list.includes(shape)

    row.toggleAttribute('data-selected', isSelected)
    row.toggleAttribute('data-hidden', !isVisible)

    button.innerHTML = getLayerIcon(shape.type)
    button.append(getName(shape))
    button.disabled = !isVisible
    button.setAttribute('aria-pressed', String(isSelected))
    // like on the board, a key adds the layer to the selected ones
    button.addEventListener('click', ({ shiftKey, metaKey, ctrlKey }) => {
      const { selection } = editor
      const isAlone = isSelected && selection.list.length === 1

      if (shiftKey || metaKey || ctrlKey) {
        selection.toggle(shape)
      } else {
        selection.multi(isAlone ? [] : [shape])
      }
    })

    eye.className = 'eye'
    eye.innerHTML = getIcon(isVisible ? 'shown' : 'hidden')
    eye.title = isVisible ? 'Hide' : 'Show'
    eye.setAttribute('aria-label', `${eye.title} ${getName(shape)}`)
    eye.addEventListener('click', () =>
      isVisible ? shape.hide() : shape.show()
    )
    row.append(button, eye)

    return row
  }

  connectButtons(root, {
    undo: () => editor.undo(),
    redo: () => editor.redo(),
    bold: toggleStyle('bold'),
    italic: toggleStyle('italic'),
    underline: toggleStyle('underline'),
    strikethrough: toggleStyle('strikethrough'),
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
    back: () => editor.selection.sendToBack(),
    backward: () => editor.selection.sendBackward(),
    forward: () => editor.selection.bringForward(),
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
  editor.on('text:select', ({ data }) => {
    letters = data.style
    update()
  })
  editor.on('text:editend', () => {
    letters = undefined
    update()
  })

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
