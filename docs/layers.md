# Layers

Where shapes overlap, the order decides which one is on top. A shape that is inserted later lies on top of the earlier ones, and four methods change that.

Select a card and move it through the stack.

```ts
const colors = ['#2a033a', '#1a73f0', '#ff6545', '#ffd23f']

const cards = colors.map((fill, index) =>
  editor.shapes.rect.insert({
    x: 120 + index * 90,
    y: 40 + index * 24,
    width: 170,
    height: 170,
    cornerRadius: 14,
    fill
  })
)

cards[1].select()
```

## Change the order

|                  |                                              |
| ---------------- | -------------------------------------------- |
| `bringToFront()` | On top of everything                         |
| `bringForward()` | One step up, over the next shape above it    |
| `sendBackward()` | One step down, under the next shape below it |
| `sendToBack()`   | Under everything except the background       |

Each shape has them, and so does the selection:

```ts
shape.bringToFront()

editor.selection.bringToFront()
```

Selected shapes keep their order among each other. If the red and the blue card are brought to the front, the one that was above the other still is.

Each call is one step of the [history](https://pikaso.app/docs/undo.md). If the shape is already in that place, nothing changes and there is no step.

:::note
"One step" counts every shape, also one that doesn't overlap or is hidden. If `bringForward()` seems to do nothing, the shape has passed one of those.

## Groups and the background

- A [group](https://pikaso.app/docs/groups.md) is one layer. All of its parts move with it.
- A shape inside a group moves within its group, and never out of it.
- The [background](https://pikaso.app/docs/board.md), with its photo and its color, always stays at the back.

## Build a layers panel

Pikaso has no panel of its own, but all that one needs. This returns the layers from top to bottom. The parts of a group are left out, as their group stands for them:

```ts
const getLayers = () =>
  [...editor.board.activeShapes]
    .filter(shape => !shape.hasGroup())
    .sort((one, other) => other.node.zIndex() - one.node.zIndex())
```

`activeShapes` has no deleted or hidden shapes. To list the hidden ones too, with an eye to show them again, start from `editor.board.shapes` and leave out those with `shape.isDeleted`.

Draw the list again after each change, and after each new selection:

```ts
const list = document.getElementById('layers') as HTMLUListElement

const drawLayers = () => {
  const layers = editor.board.shapes
    .filter(shape => !shape.isDeleted && !shape.hasGroup())
    .sort((one, other) => other.node.zIndex() - one.node.zIndex())

  list.replaceChildren(
    ...layers.map(shape => {
      const item = document.createElement('li')
      const button = document.createElement('button')

      button.textContent = shape.node.id() || shape.type
      button.disabled = shape.isInvisible
      button.addEventListener('click', () => shape.select())
      item.append(button)

      return item
    })
  )
}

editor.on(
  [
    'history:create',
    'history:undo',
    'history:redo',
    'history:reset',
    'selection:change'
  ],
  drawLayers
)
```

Every change of a design is a step of the history, so these events are enough. Give your shapes an [`id`](https://pikaso.app/docs/shapes.md) and use it as the name in the list.

## Good to know

- The order is part of the [JSON](https://pikaso.app/docs/json.md), and the same after loading.
- `node.zIndex()` also counts the background and the handles, so the lowest shape doesn't start at 0. Compare the numbers and don't show them.
