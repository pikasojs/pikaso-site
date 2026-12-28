# Selection and keyboard

People select a shape with a click and several with a drag over an empty place. Your buttons and panels work on that selection.

```ts
const { shapes, selection } = editor

shapes.circle.insert({ x: 140, y: 130, radius: 70, fill: '#1a73f0' })
shapes.rect.insert({
  x: 290,
  y: 60,
  width: 140,
  height: 140,
  fill: '#ff6545'
})
shapes.circle.insert({ x: 580, y: 130, radius: 70, fill: '#0f7a4f' })

selection.find(shape => shape.type === 'circle')
```

## Select from your code

```ts
editor.selection.multi([shape])

editor.selection.find(({ type }) => type === 'image')
```

|                                          |                                             |
| ---------------------------------------- | ------------------------------------------- |
| `selection.multi(shapes)`                | Selects these shapes and nothing else       |
| `selection.find(test)`                   | Selects all shapes that pass a test         |
| `selection.selectAll()`                  | Selects everything that people could select |
| `selection.add(shape)`, `shape.select()` | Adds one to what is selected                |
| `selection.toggle(shape)`                | Adds it, or takes it out                    |
| `selection.deselect(shape)`              | Takes one out                               |
| `selection.deselectAll()`                | Selects nothing                             |

`selection.list` has the selected shapes. Selecting isn't a step of the [history](https://pikaso.app/docs/undo.md).

## Change what is selected

These methods work on every selected shape, and each is one step of the history:

|                                                                      |                                                       |
| -------------------------------------------------------------------- | ----------------------------------------------------- |
| `duplicate()`                                                        | Copies the shapes and selects the copies              |
| `delete()`                                                           | Deletes them                                          |
| `moveX(distance)`, `moveY(distance)`                                 | Moves them, with a short animation                    |
| `bringToFront()`, `bringForward()`, `sendBackward()`, `sendToBack()` | Changes the [layers](https://pikaso.app/docs/layers.md)                   |
| `addFilter()`, `removeFilter()`                                      | Changes the [filters](https://pikaso.app/docs/filters.md)                 |
| `group(name)`                                                        | Makes a [group](https://pikaso.app/docs/groups.md) of them and selects it |

For all other changes, go through the list. `history.create()` makes one step of it:

```ts
const { list } = editor.selection

editor.history.create(
  list.map(({ node }) => node),
  () => list.forEach(shape => shape.update({ opacity: 0.5 }))
)
```

## A panel for the selected shape

`selection:change` tells you what is selected now. The list is empty when nothing is:

```ts
const panel = document.getElementById('text-panel') as HTMLElement

editor.on('selection:change', ({ shapes }) => {
  panel.hidden = !(shapes.length === 1 && shapes[0].type === 'text')
})
```

To work with the methods of one kind of shape, check its class. TypeScript then knows them:

```ts
import { TextModel } from 'pikaso'

const [selected] = editor.selection.list

if (selected instanceof TextModel) {
  selected.toggleStyle('bold')
}
```

## With the mouse

|                         |                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------------- |
| Click                   | Selects a shape                                                                                   |
| Shift + click           | Adds it to the selection                                                                          |
| Ctrl + click            | Adds it or takes it out                                                                           |
| Drag on an empty place  | Selects everything that the area touches                                                          |
| Click on an empty place | Deselects                                                                                         |
| Double click            | Edits a [text](https://pikaso.app/docs/text.md), or opens a [group](https://pikaso.app/docs/groups.md) |
| Alt while resizing      | Resizes from the center                                                                           |

## With the keyboard

|                           |                       |
| ------------------------- | --------------------- |
| Backspace, Delete         | Deletes the selection |
| Arrow keys                | Move it by 5 pixels   |
| Escape                    | Deselects             |
| Ctrl+Z, Cmd+Z             | Undo                  |
| Ctrl+Shift+Z, Cmd+Shift+Z | Redo                  |

You can change the keys and the distance in the [settings](https://pikaso.app/docs/settings.md). They do nothing while someone types in a field of your page.

There are no keys for copy and paste, because your page may have its own. `duplicate()` is one line away:

```ts
window.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'd') {
    event.preventDefault()
    editor.selection.duplicate()
  }
})
```

## Shapes that can't be selected

```ts
shape.isSelectable = false
```

This [locks one shape](https://pikaso.app/docs/shapes.md). For a board that only shows a design, turn off all of it:

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  selection: { interactive: false }
}
```

## The handles

Colors and sizes of the border and the handles are in the [settings](https://pikaso.app/docs/settings.md). One shape can have its own handles:

```ts
shape.config.transformer = {
  enabledAnchors: ['bottom-right'],
  rotateEnabled: false
}

editor.selection.reselect()
```

This isn't part of the JSON of most shapes, so set it again after `load()`.
