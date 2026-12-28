# Shapes

`editor.shapes` has an entry for every kind of shape. `insert()` puts one on the board and returns it, and with that you can change it later. The buttons below work on the heart.

```ts
const { shapes } = editor

shapes.rect.insert({
  x: 40,
  y: 40,
  width: 130,
  height: 100,
  cornerRadius: 16,
  fill: '#ff6545'
})
shapes.circle.insert({ x: 270, y: 90, radius: 52, fill: '#1a73f0' })
shapes.ellipse.insert({
  x: 440,
  y: 90,
  radiusX: 78,
  radiusY: 46,
  fill: '#ffd23f'
})
shapes.triangle.insert({ x: 610, y: 104, radius: 62, fill: '#0f7a4f' })
shapes.polygon.insert({
  x: 105,
  y: 246,
  sides: 6,
  radius: 58,
  fill: '#2a033a'
})
shapes.line.insert({
  points: [210, 290, 270, 200, 330, 290],
  stroke: '#ff6545',
  strokeWidth: 10,
  lineCap: 'round',
  lineJoin: 'round'
})
shapes.arrow.insert({
  points: [380, 246, 500, 246],
  fill: '#2a033a',
  stroke: '#2a033a',
  strokeWidth: 8,
  pointerLength: 22,
  pointerWidth: 26
})
shapes.svg.insert({
  id: 'heart',
  data: 'M12 21.6C6 16 1 11.3 1 7.2 1 3.4 4 2 6.3 2 7.6 2 10.4 2.5 12 6.5 13.6 2.5 16.5 2 17.7 2 20.3 2 23 3.6 23 7.2 23 11.3 18 15.8 12 21.6z',
  x: 555,
  y: 196,
  scaleX: 4.6,
  scaleY: 4.6,
  fill: '#ff6545'
})
```

## Kinds of shapes

| Shape      | Needs                          | Placed by       | All options                                                         |
| ---------- | ------------------------------ | --------------- | ------------------------------------------------------------------- |
| `rect`     | `width`, `height`              | Top left corner | [Rect](https://konvajs.org/api/Konva.Rect.html)                     |
| `circle`   | `radius`                       | Center          | [Circle](https://konvajs.org/api/Konva.Circle.html)                 |
| `ellipse`  | `radiusX`, `radiusY`           | Center          | [Ellipse](https://konvajs.org/api/Konva.Ellipse.html)               |
| `triangle` | `radius`                       | Center          | [RegularPolygon](https://konvajs.org/api/Konva.RegularPolygon.html) |
| `polygon`  | `sides`, `radius`              | Center          | [RegularPolygon](https://konvajs.org/api/Konva.RegularPolygon.html) |
| `line`     | `points`                       | Its points      | [Line](https://konvajs.org/api/Konva.Line.html)                     |
| `arrow`    | `points`                       | Its points      | [Arrow](https://konvajs.org/api/Konva.Arrow.html)                   |
| `svg`      | `data`, the `d` of an SVG path | Top left corner | [Path](https://konvajs.org/api/Konva.Path.html)                     |

[Text](https://pikaso.app/docs/text.md), [labels](https://pikaso.app/docs/labels.md) and [images](https://pikaso.app/docs/images.md) have their own pages. People can also [draw](https://pikaso.app/docs/drawing.md) shapes with the mouse, and you can add [your own kinds](https://pikaso.app/docs/custom-shapes.md).

## The look

These options work on every shape:

| Option                                      |                                               |
| ------------------------------------------- | --------------------------------------------- |
| `x`, `y`                                    | The place on the board. 0 if you leave it out |
| `fill`                                      | The color inside. Any CSS color               |
| `stroke`, `strokeWidth`                     | The line around it                            |
| `dash`                                      | A dashed line, such as `[10, 6]`              |
| `opacity`                                   | From 0 to 1                                   |
| `rotation`                                  | In degrees. See [rotate](https://pikaso.app/docs/rotation.md)     |
| `shadowColor`, `shadowBlur`, `shadowOffset` | A shadow. `shadowOffset` is `{ x, y }`        |
| `id`                                        | A name to [find it](#give-it-an-id) again     |

```ts
editor.shapes.rect.insert({
  x: 60,
  y: 60,
  width: 260,
  height: 160,
  cornerRadius: 20,
  fill: '#ffffff',
  stroke: '#2a033a',
  strokeWidth: 3,
  shadowColor: '#2a033a40',
  shadowBlur: 24,
  shadowOffset: { x: 0, y: 12 }
})
```

### Lines

`points` is one list with an `x` and a `y` for each point. `tension` makes the line curved, and `closed` joins its ends, so it can have a `fill`:

```ts
editor.shapes.line.insert({
  points: [60, 200, 160, 80, 260, 200, 360, 80],
  stroke: '#1a73f0',
  strokeWidth: 8,
  tension: 0.5,
  lineCap: 'round'
})
```

## Change a shape

`update()` changes any of the options, as one step of the [history](https://pikaso.app/docs/undo.md):

```ts
shape.update({ fill: '#1a73f0', opacity: 0.8 })
```

`to()` does the same with an animation. The `duration` is in seconds, and the promise resolves at the end:

```ts
await shape.to({ x: 300, opacity: 0.5, duration: 0.4 })
```

**Width and scale**

When people resize a shape, most shapes keep their `width` and get a new `scaleX`. The size on the board is `shape.width() * shape.scaleX()`. [Texts and labels](https://pikaso.app/docs/text.md) are the exception and get a new `width` or `fontSize`.

The line around a shape grows with it. Set `strokeScaleEnabled: false` to keep its width.

## Give it an id

Shapes have no `id` of their own. Set one to find a shape again, also after the design is saved and loaded:

```ts
editor.shapes.rect.insert({ id: 'cover', width: 200, height: 100 })

editor.board.find('cover')?.update({ fill: '#0f7a4f' })
```

[Templates](https://pikaso.app/docs/templates.md) use the same `id` to know where your data goes. Use each one only once.

## Copy

```ts
const copy = shape.duplicate({ x: 100, y: 100 })
```

Without options, the copy lies 10 pixels to the right and below. It has no `id`, so an `id` stays unique.

## Hide and delete

|                   | On the board | In the export | In the JSON | Undo |
| ----------------- | ------------ | ------------- | ----------- | ---- |
| `shape.hide()`    | No           | No            | Yes         | Yes  |
| `shape.delete()`  | No           | No            | No          | Yes  |
| `shape.destroy()` | No           | No            | No          | No   |

`show()` and `undelete()` bring a shape back. `destroy()` removes it for good, with its steps in the history. You rarely need it.

## Lock a shape

A locked shape can't be selected, moved or deleted by people. Your code can still change it, and it is still part of the exported image.

```ts
shape.isSelectable = false
```

The lock is saved in the [JSON](https://pikaso.app/docs/json.md). It isn't a step of the history.

## Listen to a shape

`shape.node` is the Konva object, which has the events of the mouse and of touch:

```ts
const button = editor.shapes.rect.insert({ width: 200, height: 60 })

button.node.on('click tap', () => {
  console.log(button.x(), button.y())
})
```

These listeners are not saved, so add them again after `load()`. To hear about changes of any shape, use the [events of the editor](https://pikaso.app/docs/events.md).
