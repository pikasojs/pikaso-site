# Zoom and pan

Zoom in to place something exactly, and pan to get to another part of the board.

```ts
await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })

const label = editor.shapes.label.insert({
  container: { x: 40, y: 40 },
  tag: { fill: '#ffe45c', cornerRadius: 8 },
  text: { text: 'Surf school', fontSize: 28, padding: 12 }
})

label.select()
```

The zoom only changes the view. It isn't part of the history, the exported image or the JSON.

|                          |                                                        |
| ------------------------ | ------------------------------------------------------ |
| `zoom.to(scale, point?)` | Zooms to a scale. 1 is the normal size                 |
| `zoom.by(ratio, point?)` | Zooms in or out from where it is now                   |
| `zoom.pan({ x, y })`     | Moves the view                                         |
| `zoom.fit(shapes?)`      | Shows these shapes as large as possible, or all shapes |
| `zoom.reset()`           | Goes back to the normal view                           |
| `zoom.scale`             | The scale now                                          |

They are in `editor.zoom`. The `point` stays in its place while the board grows around it. Without one, that is the center.

## Zoom with the mouse wheel

This works as in most design tools: the wheel, or two fingers on a trackpad, moves the view. With Ctrl or Cmd, or a pinch on the trackpad, it zooms around the pointer.

```ts
const { stage } = editor.board

stage.on('wheel', ({ evt }) => {
  evt.preventDefault()

  if (evt.ctrlKey || evt.metaKey) {
    editor.zoom.by(evt.deltaY > 0 ? 0.95 : 1.05, stage.getPointerPosition())
    return
  }

  editor.zoom.pan({ x: -evt.deltaX, y: -evt.deltaY })
})
```

:::caution
This listener belongs to the stage, so add it again after `load()` and `reset()`, which make a new one.

## Buttons and a percentage

There is no smallest or largest scale. Set your own:

```ts
const zoomTo = (scale: number) =>
  editor.zoom.to(Math.min(Math.max(scale, 0.25), 8))

const zoomIn = document.getElementById('zoom-in') as HTMLButtonElement

zoomIn.addEventListener('click', () => zoomTo(editor.zoom.scale * 1.25))
```

`board:zoom` comes with every change of the view:

```ts
const label = document.getElementById('zoom-scale') as HTMLElement

editor.on('board:zoom', ({ data }) => {
  label.textContent = `${Math.round(data.scale * 100)}%`
})
```

## Zoom to the selection

`fit()` leaves no space around the shapes. Zoom out a little to get some:

```ts
editor.zoom.fit(editor.selection.list)
editor.zoom.by(0.9)
```

Without shapes, `fit()` does nothing.

## Good to know

- The handles keep their size on the screen. The [size tag](https://pikaso.app/docs/size-tag.md) grows with the board.
- While the [board is being cropped](https://pikaso.app/docs/cropping.md), the zoom goes back to the normal view and stays off.
- A loaded design starts with the normal view.
- To show a large design in a small container, use [`rescale()`](https://pikaso.app/docs/settings.md) instead. 100% is then the whole board.
