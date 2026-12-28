# Size tag

A small tag below a shape can show its size. It helps where the exact size matters, such as banners, print and floor plans. It is off by default.

Drag a corner of the card, or draw another one.

```ts
const card = editor.shapes.rect.insert({
  x: 80,
  y: 50,
  width: 220,
  height: 140,
  cornerRadius: 14,
  fill: '#ff6545'
})

card.select()
```

## Turn it on

The tag is made together with the board, so it has to be in the settings that you create the editor with:

```ts
import Pikaso from 'pikaso'

const editor = new Pikaso({
  container: document.getElementById('board') as HTMLDivElement,
  measurement: {
    margin: 20,
    background: { fill: '#2a033a', cornerRadius: 6 },
    text: { fill: '#ffffff', fontSize: 14, padding: 6 }
  }
})
```

| Setting      |                                                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `margin`     | The space between the shape and the tag                                                                                         |
| `background` | The box, with the options of [Konva.Tag](https://konvajs.org/api/Konva.Tag.html). Without a `fill` there is no box              |
| `text`       | The numbers, with the options of [Konva.Text](https://konvajs.org/api/Konva.Text.html). They are black unless you say otherwise |

## When it shows

- While a shape is selected, and while it is resized
- While a shape is [drawn](https://pikaso.app/docs/drawing.md)

With several selected shapes, it shows the size of the box around all of them. If there is no room below the shape, the tag moves up into it.

The size is in pixels of the design and doesn't change with the [zoom](https://pikaso.app/docs/zoom.md). A rotated shape shows its own width and height, without the rotation.

The tag is never part of an [exported image](https://pikaso.app/docs/export.md) or the [JSON](https://pikaso.app/docs/json.md).

## Show the size in your own panel

For a field in a panel, or another unit than pixels, read the size yourself. Resizing changes the scale of most shapes and not their `width`, so multiply the two:

```ts
editor.on(['selection:change', 'selection:transform'], ({ shapes }) => {
  const [shape] = shapes ?? []

  if (shape) {
    const { width, height } = shape.node.getClientRect({
      skipTransform: true,
      skipShadow: true,
      skipStroke: true
    })

    // the scale of a flipped shape is negative
    const size = [
      Math.round(width * Math.abs(shape.scaleX())),
      Math.round(height * Math.abs(shape.scaleY()))
    ]

    console.log(size.join(' × '))
  }
})
```

This works for groups too, which have no `width` of their own.
