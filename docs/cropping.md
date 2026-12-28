# Cropping

There are two ways to crop:

|                                   | What it cuts                        | Use it for                              |
| --------------------------------- | ----------------------------------- | --------------------------------------- |
| `editor.cropper`                  | The board: its photo and all shapes | A photo editor, avatars, social formats |
| [`photo.crop()`](#crop-one-photo) | One photo that lies on the board    | Photos in a design or a template        |

Both can be undone, and both keep the whole photo and only store the area. There is one exception: if the board or its photo is rotated or flipped, `editor.cropper` draws the area as a new photo.

## Crop the board

`start()` shows the frame, `crop()` cuts, and `stop()` closes the frame without a change.

```ts
await editor.loadFromUrl('/images/surf.webp', { size: 'cover' })

editor.cropper.start({ aspectRatio: 4 / 5, width: 256, height: 320 })
```

The photo is the background of the board, from [`loadFromUrl()` or `loadFromFile()`](https://pikaso.app/docs/board.md). While the frame is open, nothing is selected and the zoom of the board is off.

Calling `start()` again does nothing while a frame is open. To change an option, stop first:

```ts
editor.cropper.stop()
editor.cropper.start({ aspectRatio: 16 / 9 })
```

### Ratios

The frame is a square, unless you say otherwise.

```ts
editor.cropper.start({ aspectRatio: 4 / 5 }) // a post
editor.cropper.start({ aspectRatio: 9 / 16 }) // a story
editor.cropper.start({ keepRatio: false }) // any shape the user likes
```

With `keepRatio: false` the frame also gets a handle at its top and its bottom.

### A round frame

```ts
editor.cropper.start({ circular: true, radius: 120 })
```

Only the frame is round. The result is the square around it, so the corners are still there. Show it with `border-radius: 50%`.

### A frame that stands still

With `fixed: true` the user moves the photo and the frame stays, as in most apps for avatars. `zoom()` makes the photo larger. Only call it in this mode, while the frame is open.

```ts
await editor.loadFromUrl('/images/dog-wide.webp', { size: 'cover' })

editor.cropper.start({ circular: true, fixed: true, radius: 180 })
editor.cropper.zoom(1.2)
```

A slider for the zoom:

```ts
const slider = document.querySelector<HTMLInputElement>('#zoom')!

editor.cropper.start({ fixed: true })

slider.addEventListener('input', () => {
  if (editor.cropper.isActive) {
    editor.cropper.zoom(slider.valueAsNumber)
  }
})
```

If the board is rotated, `fixed` is ignored and the user moves the frame.

### All options

| Option                  | Default                              |                                                                                                 |
| ----------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `aspectRatio`           | `1`                                  | The width of the frame divided by its height                                                    |
| `keepRatio`             | `true`                               | Whether the frame keeps this ratio. A round frame always does                                   |
| `width`, `height`       |                                      | The size of the frame at the start                                                              |
| `marginRatio`           | `1.1`                                | Without a size, the frame is as wide as the board divided by this, or smaller if it is too high |
| `x`, `y`                | the center                           | The place of the frame. For a round one, the place of its center                                |
| `minWidth`, `minHeight` | `100`                                | The smallest size that the user can give the frame                                              |
| `fixed`                 | `false`                              | The frame stands still, and the user moves the photo                                            |
| `circular`              | `false`                              | A round frame                                                                                   |
| `radius`                |                                      | The size of a round frame at the start, in place of `width` and `height`                        |
| `overlay`               | `{ color: '#262626', opacity: 0.5 }` | The shade outside of the frame                                                                  |
| `guides`                | 3 lines each way                     | The lines in the frame: `show`, `count`, `color`, `width` and `dash`                            |
| `circle`                |                                      | The line of a round frame: `borderStroke`, `borderStrokeWidth` and `borderDash`                 |
| `transformer`           |                                      | The line and the handles, with the options of Konva's `Transformer`                             |

The sizes are pixels of the board. On a photo of 4000 pixels that is shown 800 pixels wide, an `anchorSize` of 14 looks like 3, so multiply it by 5.

`count: 2` divides the frame into thirds. A round frame always has two lines, through its center.

To use the same look every time, put these options in the [settings](https://pikaso.app/docs/settings.md):

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  cropper: {
    guides: { count: 2, color: '#ffffff80', dash: [] },
    overlay: { color: '#000000', opacity: 0.7 },
    transformer: { borderStroke: '#ffffff', borderDash: [] }
  }
}
```

### Read and move the frame

```ts
editor.cropper.isActive // whether a frame is open
editor.cropper.getRect() // { x, y, width, height }, or null if none is open
editor.cropper.setPosition({ x: 40, y: 40 })
```

If the frame is fixed, `setPosition()` moves the photo.

### Crop without a frame

```ts
await editor.cropper.crop({
  rect: { x: 40, y: 40, width: 300, height: 200 }
})
```

### After a crop

`crop()` returns the area that it cut, and emits the event `crop`. It is one step of the history.

The board takes the shape of the frame and becomes as large as fits in its old size. If a box on your page has to follow, read the new size:

```ts
editor.on('crop', () => {
  const { width, height } = editor.board.getDimensions()

  console.log(width, height)
})
```

An [export](https://pikaso.app/docs/export.md) has the size of the board. If the photo is larger than that, a `pixelRatio` above 1 brings back its details:

```ts
const blob = await editor.export.toBlob({ pixelRatio: 2 })
```

## Crop one photo

A photo on the board has its own crop. Drag the edges, then click next to the photo to finish. In this example, a double click starts again.

```ts
const photo = await editor.shapes.image.insert('/images/surf.webp', {
  x: 120,
  y: 20,
  width: 480,
  height: 320
})

photo.crop({ x: 100, y: 0, width: 240, height: 240 })
photo.startCropping()

// crop again after a double click
photo.node.on('dblclick dbltap', () => photo.startCropping())
```

`crop()` takes an area of the photo as you see it on the board. `startCropping()` lets the user do it, until the photo is deselected or you call `stopCropping()`.

```ts
image.crop({ x: 20, y: 20, width: 200, height: 100 })

image.startCropping()
image.isCropping // true
image.stopCropping()
```

The hidden part is also there after the design was [saved and loaded](https://pikaso.app/docs/json.md), so a crop can be changed at any time.
