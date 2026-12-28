# Undo and redo

Everything that a user or your code does through Pikaso is a step of the history. Move the ball, press a button, then undo.

```ts
const ball = editor.shapes.circle.insert({
  id: 'ball',
  x: 120,
  y: 130,
  radius: 60,
  fill: '#ff6545'
})

ball.select()
```

```ts
editor.undo()
editor.redo()
```

Ctrl+Z or Cmd+Z works too, and with Shift it redoes.

## What is a step

| A step                                                     | Not a step                                              |
| ---------------------------------------------------------- | ------------------------------------------------------- |
| Insert, draw, delete, duplicate                            | Selecting, and opening a group                          |
| Move, resize, rotate, flip, also with the mouse            | Zoom and pan                                            |
| `update()`, `to()`, filters, layers, hiding                | Locking with `isSelectable`                             |
| Editing a text, from the double click to the click outside | `destroy()`, which also removes the steps of that shape |
| Groups, the background, cropping, `fillTemplate()`         | `load()` and `reset()`, which empty the history         |

A drag is one step, however long it is. So is a change of ten selected shapes. A call that changes nothing makes no step.

A new change after an undo drops the steps that could be redone, as in every editor.

## Undo and redo buttons

Every event of the history says what is possible now:

```ts
const undo = document.getElementById('undo') as HTMLButtonElement
const redo = document.getElementById('redo') as HTMLButtonElement

undo.addEventListener('click', () => editor.undo())
redo.addEventListener('click', () => editor.redo())

editor.on(
  ['history:create', 'history:undo', 'history:redo', 'history:reset'],
  ({ data }) => {
    undo.disabled = !data.canUndo
    redo.disabled = !data.canRedo
  }
)
```

## Several changes in one step

Without this, the two updates would take two undos:

```ts
const cover = editor.shapes.rect.insert({ width: 200, height: 100 })
const title = editor.shapes.text.insert({ text: 'Sale' })

editor.history.create([cover.node, title.node], () => {
  cover.update({ fill: '#2a033a' })
  title.update({ fill: '#ffffff' })
})
```

The first argument is every node that the function changes. The undo doesn't bring back a node that is missing there. The function can't be `async`.

When a change has a start and an end, such as a slider, use `begin()` and `end()`. Everything in between is one step:

```ts
editor.history.begin(shape.node)

shape.update({ opacity: 0.8 })
shape.update({ opacity: 0.6 })

editor.history.end()
```

Call `end()` in any case. Until then, undo and redo do nothing. See [a slider for a filter](https://pikaso.app/docs/filters.md).

## Changes on the Konva node

A change that you make on the node itself isn't seen by the history. Use `shape.update()`, or wrap it:

```ts
const { node } = shape

editor.history.create(node, () => {
  node.setAttrs({ opacity: 0.5 })
})
```

## Jump and clear

```ts
editor.history.getStep() // the current step, or -1 at the start
editor.history.getList() // all steps
editor.history.jump(-1) // back to the start
editor.history.clear() // forget all steps and keep the design
```

`clear()` is useful after your code has built the start of a design, so that people can't undo it:

```ts
editor.shapes.text.insert({ id: 'title', text: 'Your title' })

editor.history.clear()
```

## Good to know

- The history keeps the last 100 steps. Change that with `history.limit` in the [settings](https://pikaso.app/docs/settings.md).
- An undo doesn't bring back the selection of a deleted shape, only the shape.
- The history isn't saved in the [JSON](https://pikaso.app/docs/json.md).
- To turn off only the keys, set `history: { keyboard: { enabled: false } }`.
