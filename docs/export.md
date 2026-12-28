# Export images

An export is a picture of the board as people see it, without the handles, the snap lines and the zoom.

```ts
const url = editor.export.toImage()

const blob = await editor.export.toBlob({
  mimeType: 'image/jpeg',
  quality: 0.9,
  pixelRatio: 2
})
```

`toImage()` returns a data URL, which works as the `src` of an image. `toBlob()` returns a `Blob`, which is smaller and better to upload or to save.

| Option                      | Default         |                                                                       |
| --------------------------- | --------------- | --------------------------------------------------------------------- |
| `pixelRatio`                | `1`             | 2 makes the image twice as wide and twice as high as the board        |
| `mimeType`                  | `'image/png'`   | Also `'image/jpeg'`, and `'image/webp'` where the browser can make it |
| `quality`                   |                 | From 0 to 1, for JPEG and WebP                                        |
| `x`, `y`, `width`, `height` | the whole board | The area to export, in pixels of the board                            |

## Which format

| Format | Use it for                                                          |
| ------ | ------------------------------------------------------------------- |
| PNG    | Text, logos and anything with a transparent background. Large files |
| JPEG   | Photos. It can't be transparent                                     |
| WebP   | Both, in smaller files. Not every browser can make it               |

A part of the board without a color is transparent in a PNG and black in a JPEG. Give the board a color first:

```ts
editor.board.background.fill('#ffffff')
```

A format that the browser can't make becomes a PNG, so check `blob.type` if it matters.

## The size

The image has the size of the board times `pixelRatio`. For an image with a given width:

```ts
const width = 1080

const blob = await editor.export.toBlob({
  pixelRatio: width / editor.board.stage.width()
})
```

Texts and shapes are drawn again in the new size, so they stay sharp. Photos are as sharp as their files. A shape with a [filter](https://pikaso.app/docs/filters.md) is enlarged like a photo.

A small value makes a preview for a list of designs:

```ts
const preview = editor.export.toImage({
  pixelRatio: 0.25,
  mimeType: 'image/jpeg',
  quality: 0.8
})
```

Both methods fail with a clear message if the image is too large. How large it can be depends on the browser.

## Upload

```ts
const body = await editor.export.toBlob()

await fetch('/upload', { method: 'POST', body })
```

## Download

```ts
const link = document.createElement('a')

link.download = 'design.png'
link.href = editor.export.toImage({ pixelRatio: 2 })
link.click()
```

## Copy to the clipboard

Browsers take a PNG there:

```ts
await navigator.clipboard.write([
  new ClipboardItem({ 'image/png': editor.export.toBlob() })
])
```

## Export a part

An area of the board, here the one around a shape:

```ts
const area = shape.node.getClientRect({ relativeTo: editor.board.layer })

const blob = await editor.export.toBlob({ ...area, pixelRatio: 2 })
```

Or one shape alone, without what is behind it:

```ts
const url = shape.node.toDataURL({ pixelRatio: 2 })
```

## PDF

Pikaso doesn't make PDF files, but a library such as [jsPDF](https://github.com/parallax/jsPDF) can put the image in one:

```js
const { width, height } = editor.board.stage.size()

const pdf = new jsPDF({
  orientation: width > height ? 'landscape' : 'portrait',
  unit: 'px',
  format: [width, height]
})

const image = editor.export.toImage({ pixelRatio: 2 })

pdf.addImage(image, 'PNG', 0, 0, width, height)
pdf.save('design.pdf')
```

The text in it is part of the picture, so it can't be selected.

## "The canvas is tainted"

An export fails with a security error if the board has an image of a domain that doesn't allow it. See [images of other domains](https://pikaso.app/docs/images.md).
