# Rotate and flip

You can turn or mirror one shape, or the board with everything on it.

|                                | What it changes                                 |
| ------------------------------ | ----------------------------------------------- |
| `shape.rotate(angle)`          | One shape                                       |
| `editor.rotation.transform()`  | The board, which changes its size to fit        |
| `editor.rotation.straighten()` | The photo and the shapes, in a board that stays |
| `shape.flipX()`, `flipY()`     | One shape                                       |
| `editor.flip`                  | A list of shapes, or everything                 |

All angles are in degrees and go clockwise. They say where the shape or the board ends up, not how far it turns. Calling `rotate(45)` twice gives the same as calling it once.

## Rotate one shape

People turn a shape with the round handle below it. It clicks into place at every 45 degrees, and a small tag shows the angle. In your code, there are two ways, and they don't give the same picture:

```ts
const title = editor.shapes.text.insert({
  text: 'Fresh pasta',
  x: 190,
  y: 110,
  fontSize: 64,
  fontFamily: 'Gabarito',
  fontStyle: '800',
  fill: '#2a033a'
})

title.select()
```

`rotate()` keeps the center of the shape where it is, like the handle does. `update()` and `to()` change the `rotation` of the Konva node, which turns around the point that the shape is placed by: the top left corner of a text, a rectangle or an image, and the center of a circle.

To turn a shape further from where it is now:

```ts
shape.rotate(shape.node.rotation() + 90)
```

To take the handle away, or to choose the angles that it clicks into:

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  selection: {
    transformer: { rotationSnaps: [0, 90, 180, 270] }
  }
}
```

`rotateEnabled: false` removes it.

## Rotate the board

This is for photo editors: the photo is the [background](https://pikaso.app/docs/board.md) of the board, and arrows or texts on it have to turn with it.

```ts
await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })

editor.shapes.arrow.insert({
  points: [90, 260, 250, 200],
  stroke: '#ffe45c',
  fill: '#ffe45c',
  strokeWidth: 8
})
```

### transform

`transform()` turns the board with everything on it. The board gets the size of the turned photo, so nothing is cut off, and it is shown smaller if it doesn't fit in its container. An [export](https://pikaso.app/docs/export.md) has that new size, with empty corners unless the angle is a multiple of 90.

Use it for buttons that turn by a quarter:

```ts
let angle = 0

const turnRight = () => {
  angle = (angle + 90) % 360
  editor.rotation.transform(angle)
}
```

`transform(0)` brings the board back to its normal angle and size.

### straighten

`straighten()` turns the photo and the shapes, each around its own center. The board keeps its size, so the corners of the photo leave the board and empty corners appear. Use it for small angles, to get a horizon level, and [crop](https://pikaso.app/docs/cropping.md) the rest away.

## Flip

```ts
shape.flipX() // left becomes right
shape.flipY() // top becomes bottom
```

A shape stays in its place and only its content is mirrored. This works for texts too, which can't be read then.

`editor.flip` does it for a list of shapes, as one step of the history. Without a list, it flips the photo of the background and every shape:

```ts
editor.flip.horizontal(editor.selection.list)

editor.flip.vertical()
```

## Good to know

- All of these can be undone, and are part of the [JSON](https://pikaso.app/docs/json.md).
- They emit `shape:rotate`, `rotation:transform`, `rotation:straighten`, `flip:x` and `flip:y`. See [events](https://pikaso.app/docs/events.md).
- A part of a group can't be flipped with `editor.flip`. Flip the `container` of the group.
