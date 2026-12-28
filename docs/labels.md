# Labels

A label is a text with a box behind it. The box always fits the text, also while someone types. Use it for price tags, buttons, captions on photos and speech bubbles.

Double-click the bubble and type something longer.

```ts
await editor.loadFromUrl('/images/puppy.webp', { size: 'cover' })

const label = editor.shapes.label.insert({
  container: { x: 360, y: 170 },
  tag: {
    fill: '#ffffff',
    cornerRadius: 18,
    pointerDirection: 'down',
    pointerWidth: 26,
    pointerHeight: 20
  },
  text: {
    text: 'Is it Friday yet?',
    fontFamily: 'Gabarito',
    fontStyle: '700',
    fontSize: 40,
    padding: 18,
    fill: '#2a033a'
  }
})

label.select()
```

A text without a box is a [`text`](https://pikaso.app/docs/text.md).

## The three parts

`insert()` takes one object for each part, with the options of the Konva node with the same name:

| Part        | What it is                                             | Often used                                                                | Change it with |
| ----------- | ------------------------------------------------------ | ------------------------------------------------------------------------- | -------------- |
| `container` | The whole label                                        | `x`, `y`, `id`, `opacity`, `rotation`                                     | `update()`     |
| `tag`       | [The box](https://konvajs.org/api/Konva.Tag.html)      | `fill`, `stroke`, `cornerRadius`, `pointerDirection`, `shadowBlur`        | `updateTag()`  |
| `text`      | [The letters](https://konvajs.org/api/Konva.Text.html) | `text`, `fontSize`, `fontFamily`, `fontStyle`, `fill`, `padding`, `align` | `updateText()` |

Only `container` and `text` are needed. The space around the letters is the `padding` of the `text`.

```ts
label.update({ x: 80, opacity: 0.9 })
label.updateTag({ fill: '#ffd23f', cornerRadius: 12 })
label.updateText({ text: 'Sold', fontSize: 60 })
```

Each call is one step of the [history](https://pikaso.app/docs/undo.md). To make one step of all three:

```ts
const nodes = [label.node, label.tagNode, label.textNode]

editor.history.create(nodes, () => {
  label.updateTag({ fill: '#2a033a' })
  label.updateText({ fill: '#ffffff' })
})
```

## The pointer

A box can have a small triangle on one side, which makes it a speech bubble or a marker on a photo.

| Option of `tag`    | Default  |                                                            |
| ------------------ | -------- | ---------------------------------------------------------- |
| `pointerDirection` | `'none'` | The side with the pointer: `up`, `down`, `left` or `right` |
| `pointerWidth`     | `0`      | How far it goes from left to right                         |
| `pointerHeight`    | `0`      | How far it goes from top to bottom                         |

Set all three. With a direction alone, there is no pointer to see.

**The tip is the place of the label**

With a pointer, `x` and `y` are the place of its tip and no longer the top left corner of the box. That is handy for a marker: put the label on the thing that it points to, and the box finds its own place.

It also means that the box moves if you change the direction later. This keeps the letters, and with them the box, where they are, in one step of the history:

```ts
const nodes = [label.node, label.tagNode, label.textNode]

editor.history.create(nodes, () => {
  const before = label.textNode.getClientRect()

  label.updateTag({ pointerDirection: 'left' })

  const after = label.textNode.getClientRect()

  label.update({
    x: label.x() + before.x - after.x,
    y: label.y() + before.y - after.y
  })
})
```

If the pointer goes from the top or the bottom to a side, swap `pointerWidth` and `pointerHeight` too. Then it keeps its shape.

## The size of the box

The box is as wide as the longest line. A new line starts where the text has a `\n`. With a `width`, the text wraps and the box keeps that width:

```ts
label.updateText({ width: 240, align: 'center' })
```

`width: 'auto'` lets it grow again. The same happens if someone drags the handles: the ones on the sides set the width, and the corners change the size of the letters and the padding.

If the box has to keep its size, let the letters shrink instead, with a `width`, a `height` and `maxFontSize`. See [fit a text into its box](https://pikaso.app/docs/text.md).

## Editing and styles

Labels have the same editing as texts: a double click to type, the keys for bold and italic, and [styles for a part of the text](https://pikaso.app/docs/text.md).

```ts
label.startEditing()

label.toggleStyle('bold', { start: 0, end: 2 })
label.updateStyle({ fill: '#ff6545' }, { start: 0, end: 2 })
```

If someone removes all of the letters, the label is deleted. Undo brings it back.

## Good to know

- People can't draw a label with the mouse, so there is no `draw()`. Insert one and call `startEditing()`.
- In a [template](https://pikaso.app/docs/templates.md), the `id` belongs in the `container`. `fillTemplate()` then changes the text of the label.
- `editor.board.find()` returns any kind of shape. Check it before you use the methods of a label:

```ts
import { LabelModel } from 'pikaso'

const bubble = editor.board.find('bubble')

if (bubble instanceof LabelModel) {
  bubble.updateText({ text: 'Sold' })
}
```
