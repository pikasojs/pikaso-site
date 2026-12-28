# Snapping

Snapping helps people to line things up by hand. While a shape is dragged, guide lines appear as soon as it lines up with something, and the shape jumps to that line. It is off until you turn it on.

Drag the small card along the square, or to the middle of the board.

```ts
editor.snapGrid.enable()
editor.snapGrid.setOptions({
  stroke: '#1a73f0',
  strokeWidth: 1.5,
  dash: [5, 5]
})

editor.shapes.rect.insert({
  x: 80,
  y: 60,
  width: 180,
  height: 180,
  fill: '#ffd23f'
})

const card = editor.shapes.rect.insert({
  x: 400,
  y: 84,
  width: 180,
  height: 110,
  fill: '#ff6545'
})

card.select()
```

## Turn it on

Turn it on for the whole time with a setting. The object holds the look of the lines, and `{}` is enough for the default look:

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  snapToGrid: { stroke: '#1a73f0', strokeWidth: 1.5 }
}
```

Or switch it while the editor runs, for example from a button in your toolbar:

```ts
const button = document.getElementById('snapping') as HTMLButtonElement

button.addEventListener('click', () => {
  if (editor.snapGrid.isActive) {
    editor.snapGrid.disable()
  } else {
    editor.snapGrid.enable()
  }

  button.setAttribute('aria-pressed', String(editor.snapGrid.isActive))
})
```

## What a shape snaps to

Three lines of the dragged shape can snap in each direction: its two sides and its center. They snap to the same three lines of:

- every other shape on the board, also a [locked](https://pikaso.app/docs/shapes.md) one
- the board itself

Hidden and deleted shapes don't count. If several lines are close enough, the nearest one wins, once from left to right and once from top to bottom. So a shape can snap to two lines at the same time.

The box around the shape is what counts. For a rotated shape that is the upright box around it, and a shadow is left out.

### Several shapes and groups

Selected shapes that are dragged together snap as one, with the box around all of them. A [group](https://pikaso.app/docs/groups.md) does too. If a group is open, its parts snap to each other and to the shapes outside of the group.

## How close it has to be

A line attracts a shape from a distance of 5 pixels. Set a larger distance if the shapes should stick more:

```ts
editor.snapGrid.setOffset(10)
```

The distance doesn't grow with the [zoom](https://pikaso.app/docs/zoom.md). People who zoom in can place a shape more exactly.

## The look of the lines

`setOptions()` takes the options of a [Konva line](https://konvajs.org/api/Konva.Line.html). It replaces the earlier options, so pass all that you need:

```ts
editor.snapGrid.setOptions({
  stroke: '#ff6545',
  strokeWidth: 1,
  dash: []
})
```

| Option        | Default  |                                                               |
| ------------- | -------- | ------------------------------------------------------------- |
| `stroke`      | `'#000'` | The color                                                     |
| `strokeWidth` | `1`      | The width in pixels                                           |
| `dash`        | `[2, 6]` | The length of the dashes and the gaps. `[]` draws a full line |
| `opacity`     | `1`      | From 0 to 1                                                   |

The lines are never part of an [exported image](https://pikaso.app/docs/export.md) or the [JSON](https://pikaso.app/docs/json.md).

## Pause it while a key is held

Many design tools let people hold a key to place a shape freely:

```ts
window.addEventListener('keydown', ({ key }) => {
  if (key === 'Control') {
    editor.snapGrid.disable()
  }
})

window.addEventListener('keyup', ({ key }) => {
  if (key === 'Control') {
    editor.snapGrid.enable()
  }
})
```

## Good to know

- Only dragging snaps. Resizing and the arrow keys don't.
- There is no grid with fixed steps, although the property is called `snapGrid`. Shapes only snap to each other and to the board.
- Snapping isn't part of a design. It isn't saved, and it stays as it is after `load()` and `reset()`.
