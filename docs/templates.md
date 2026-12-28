# Templates

A template is a design whose texts and photos have an `id`. `fillTemplate()` puts your data in them. Use it for posts of a series, certificates, tickets, or a picture for each product of a shop.

```ts
const font = { fontFamily: 'League', fill: '#ffe45c' }

editor.board.background.fill('#2a033a')

await editor.shapes.image.insert('/images/singer.webp', {
  id: 'photo',
  x: 420,
  y: 0,
  width: 300,
  height: 320,
  crop: { x: 240, y: 0, width: 600, height: 640 }
})
editor.shapes.text.insert({
  ...font,
  id: 'band',
  text: 'THE LATE TRAINS',
  x: 40,
  y: 36,
  width: 340,
  height: 170,
  maxFontSize: 90
})
editor.shapes.text.insert({
  ...font,
  id: 'city',
  text: 'Lisbon',
  x: 40,
  y: 236,
  width: 340,
  maxFontSize: 46
})
```

## 1. Make the template

Give an `id` to each part that changes. You can do it in your code:

```ts
editor.shapes.text.insert({
  id: 'city',
  text: 'Lisbon',
  x: 40,
  y: 40,
  width: 400,
  height: 90,
  maxFontSize: 80,
  fontFamily: 'Gabarito'
})
```

Or let people design it on the board and name the selected shape:

```ts
editor.selection.list[0]?.update({ id: 'city' })
```

With [`maxFontSize`](https://pikaso.app/docs/text.md), a long name gets smaller letters and stays in its box. Then save the design as [JSON](https://pikaso.app/docs/json.md).

## 2. Fill it

```ts
await editor.fillTemplate({
  city: 'Oslo',
  photo: '/images/pool.webp'
})
```

| The shape   | Takes             | What stays                                                               |
| ----------- | ----------------- | ------------------------------------------------------------------------ |
| Text, label | A string          | The place, the box, the font and the color. Styles of single words don't |
| Image       | A URL or a `File` | The frame, the angle, the corners and the filters                        |

A new photo fills the frame of the old one, and what doesn't fit is cut off. The [background photo](https://pikaso.app/docs/board.md) works too, once it has an `id`. You only have to pass the parts that change.

It waits for the images and the fonts, and is one step of the history. It rejects and changes nothing if:

- an `id` doesn't exist or is used twice
- an image or a font can't be loaded
- a text doesn't fit its box, even with its smallest font size

The message names the part, such as `The text of "city" does not fit its box`.

### Change something else

`fillTemplate()` changes texts and photos. For a color, or a badge that isn't always there, find the shape:

```ts
editor.board.find('badge')?.hide()
editor.board.find('card')?.update({ fill: '#0f7a4f' })
```

## 3. Many images from one design

```ts
const rows = [
  { city: 'Lisbon', date: 'Fri 12 June' },
  { city: 'Oslo', date: 'Fri 26 June' }
]

await editor.load(json)

for (const row of rows) {
  await editor.fillTemplate(row)

  const blob = await editor.export.toBlob({ mimeType: 'image/jpeg' })

  console.log(row.city, blob.size)
}
```

Fill and export one after the other, as here. Two at the same time would share one board.

The same code runs [in Node](https://pikaso.app/docs/node.md), without a page.

## A form for a template

This makes a field for each text that has an `id`:

```ts
import { LabelModel, TextModel } from 'pikaso'

const form = document.querySelector('form') as HTMLFormElement

editor.board.activeShapes.forEach(shape => {
  const id = shape.node.id()

  if (!id || !(shape instanceof TextModel || shape instanceof LabelModel)) {
    return
  }

  const input = document.createElement('input')

  input.name = id
  input.value = shape.textNode.text()
  input.addEventListener('change', () => {
    editor.fillTemplate({ [id]: input.value }).catch(console.error)
  })

  form.append(input)
})
```

**Data from users**

If the values come from users, check the image URLs before you pass them on.
:::
