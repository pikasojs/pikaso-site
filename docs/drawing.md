# Drawing

Every shape can also be drawn by the user. Call `draw()` in place of `insert()`, with the same options but without a place and a size.

The pencil is on. Draw on this board, or pick another tool.

```ts
editor.shapes.pencil.draw({
  stroke: '#ff6545',
  strokeWidth: 8
})
```

## The tools

| Tool                            | What people do                                                      |
| ------------------------------- | ------------------------------------------------------------------- |
| `pencil`                        | Draw freehand. It stays on, so they can draw one line after another |
| `rect`                          | Drag from one corner to the other. Shift makes a square             |
| `svg`                           | Drag from one corner to the other. The path keeps its proportions   |
| `ellipse`                       | Drag from the center. Shift makes a circle                          |
| `circle`, `triangle`, `polygon` | Drag from the center to set the size                                |
| `line`, `arrow`                 | Drag from one end to the other                                      |
| `text`                          | Click where the text should be                                      |

`polygon` needs its `sides`, `svg` its `data`, and `text` its `text`:

```ts
editor.shapes.polygon.draw({ sides: 6, fill: '#1a73f0' })
editor.shapes.text.draw({ text: 'New text', fontSize: 40 })
```

[Labels](https://pikaso.app/docs/labels.md) and [images](https://pikaso.app/docs/images.md) can't be drawn. Insert them instead.

All tools except the pencil stop after one shape. Each shape, and each line of the pencil, is one step of the [history](https://pikaso.app/docs/undo.md).

## Pencil, marker and eraser

They are all the pencil, with other options:

```ts
// a pencil
editor.shapes.pencil.draw({ stroke: '#2a033a', strokeWidth: 4 })
```

```ts
// a marker
editor.shapes.pencil.draw({
  stroke: '#ffd23f',
  strokeWidth: 28,
  opacity: 0.5
})
```

```ts
// an eraser
editor.shapes.pencil.draw({
  stroke: '#000000',
  strokeWidth: 30,
  globalCompositeOperation: 'destination-out'
})
```

`lineCap: 'round'` and `lineJoin: 'round'` make the ends and the corners round, and `tension: 0.4` makes the line smoother.

**How the eraser works**

It draws a line that makes everything under it transparent: the shapes, and the background too. The line is a shape like any other, so it can be undone, and it is part of the JSON. If someone moves it, the hole moves along. Lock it with `isSelectable = false` if you don't want that.

## Stop drawing

Escape stops it, and so does your code:

```ts
editor.board.setActiveDrawing(null)
```

A new `draw()` or `insert()` also stops the current tool. To keep Escape for something else, set `drawing: { keyboard: { cancelOnEscape: false } }` in the [settings](https://pikaso.app/docs/settings.md).

## Buttons for the tools

`board:change-active-drawing` tells you which tool is on, also when it stops by itself:

```ts
const pencil = document.getElementById('pencil') as HTMLButtonElement

pencil.addEventListener('click', () => {
  if (editor.board.activeDrawing === 'Pencil') {
    editor.board.setActiveDrawing(null)
    return
  }

  editor.shapes.pencil.draw({ stroke: '#ff6545', strokeWidth: 8 })
})

editor.on('board:change-active-drawing', ({ data }) => {
  pencil.classList.toggle('active', data.type === 'Pencil')
})
```

The names are `Pencil`, `Rect`, `Circle`, `Arrow` and so on, or `null` when no tool is on.

## Select a shape once it is drawn

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  drawing: { autoSelect: true }
}
```

It then has its handles at once, so people can correct the size.

## Good to know

- While a tool is on, shapes on the board can't be selected or moved. People draw over them.
- A click without a drag adds nothing, except for `text`.
- With [`measurement`](https://pikaso.app/docs/size-tag.md), a tag shows the size while people draw. The pencil has none.
- Drawing works while the board is [zoomed](https://pikaso.app/docs/zoom.md). The size is that of the board, not of the screen.
