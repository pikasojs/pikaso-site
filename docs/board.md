# Board and background

The board is the page your users design on. Behind all shapes it has a background with two parts: a photo, and a color on top of it. People can't select or move the background by accident.

```ts
await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })
```

## Color

```ts
editor.board.background.fill('#fff3dc')
```

A new board has no color, so it is transparent, also in an exported PNG. A JPEG can't be transparent and shows black there, so fill the board before you [export](https://pikaso.app/docs/export.md) one.

The color lies over the photo. To tint a photo, use a color that is partly see-through, such as `#ff654566` or `rgb(255 101 69 / 40%)`. `fill('transparent')` takes the color away.

For a gradient, use the options of a Konva shape on the `overlay`:

```ts
editor.board.background.overlay.update({
  fillPriority: 'linear-gradient',
  fillLinearGradientStartPoint: { x: 0, y: 0 },
  fillLinearGradientEndPoint: { x: 0, y: 440 },
  fillLinearGradientColorStops: [0, '#ff6545', 1, '#2a033a']
})
```

The `overlay` gets its size from `fill()` or from a photo, so call one of them first.

## Photo

```ts
await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })
```

The promise rejects if the photo can't be loaded, and the board stays as it was. If two photos load at the same time, the one that you asked for last wins.

A new photo is a step of the history and keeps the [filters](https://pikaso.app/docs/filters.md) of the one before. If the photo is where people start, call `editor.history.clear()` after it.

### How the photo fits

| `size`    | The board             | The photo                                        | Use it for                   |
| --------- | --------------------- | ------------------------------------------------ | ---------------------------- |
| `resize`  | Gets the photo's size | Keeps its size. This is the default              | A photo editor               |
| `cover`   | Stays                 | Fills the board, and what doesn't fit is cut off | A poster with a photo behind |
| `contain` | Stays                 | Is visible as a whole, with an empty part        | Logos and product photos     |
| `stretch` | Stays                 | Fills the board, also if that distorts it        | Patterns and textures        |
| `auto`    | Stays                 | Keeps its own size                               | Placing it yourself          |

The photo starts at the top left corner. `x` and `y` move it, for example to center what `cover` cuts off:

```ts
await editor.loadFromUrl('/images/surf.webp', { size: 'cover', x: 0, y: -40 })
```

With `resize`, a photo from a phone makes a board of 4000 pixels or more. It is shown smaller if it doesn't fit in the container.

### Let people pick a photo

```ts
const input = document.querySelector('input') as HTMLInputElement

input.addEventListener('change', async () => {
  const [file] = input.files ?? []

  if (!file) {
    return
  }

  try {
    await editor.loadFromFile(file, { size: 'cover' })
  } catch {
    console.error('This file is not an image that the browser can show')
  }
})
```

### Change or remove it

The photo and the color are shapes: `editor.board.background.image` and `editor.board.background.overlay`. They take [filters](https://pikaso.app/docs/filters.md), `update()` and `hide()` like any other shape.

```ts
const { image: photo } = editor.board.background

photo.addFilter({ name: 'Blur', options: { blurRadius: 8 } })
photo.hide()
photo.delete()
```

With an `id`, a [template](https://pikaso.app/docs/templates.md) can change it too: `photo.update({ id: 'background' })`.

## Crop the board

`editor.cropper` cuts the photo and all shapes at once. See [cropping](https://pikaso.app/docs/cropping.md).

```ts
editor.cropper.start({ aspectRatio: 4 / 5 })

await editor.cropper.crop()
```

## Find what is on the board

|                             |                                                     |
| --------------------------- | --------------------------------------------------- |
| `editor.board.find(id)`     | The shape with this `id`, or `undefined`            |
| `editor.board.activeShapes` | All shapes that are visible, also those in groups   |
| `editor.board.shapes`       | All shapes, with the hidden and the deleted ones    |
| `editor.board.stage.size()` | The `width` and the `height` of the board in pixels |

Deleted shapes stay in the list so that an undo can bring them back. Check `shape.isDeleted`.

## Start again

`reset()` empties the board and its history, and brings back the size from the settings. Your event listeners stay.

```ts
editor.reset()
```

`reset()` can't be undone. This empties the board as one step of the history, so people can bring everything back:

```ts
const shapes = editor.board.activeShapes

editor.history.create(
  shapes.map(({ node }) => node),
  () => shapes.forEach(shape => shape.delete())
)
```
