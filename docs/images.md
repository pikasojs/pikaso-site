# Images

A photo on the board is a shape: people can move, resize and turn it. It keeps its whole file, so a crop or a replaced photo is never final.

```ts
const photo = await editor.shapes.image.insert('/images/surf.webp', {
  x: 150,
  y: 40,
  width: 420,
  height: 280
})

photo.select()
```

This page is about photos among the other shapes. For a photo behind them, see [board and background](https://pikaso.app/docs/board.md).

## Insert one

```ts
const photo = await editor.shapes.image.insert('/images/surf.webp', {
  x: 40,
  y: 40,
  width: 480,
  height: 320
})
```

The first argument is a URL, a `File`, or a Konva image. The browser decides which formats work: PNG, JPEG, WebP, SVG, GIF without its animation, and more.

The promise resolves when the photo is on the board. It rejects with "The image could not be loaded" if the URL is wrong or the file isn't an image.

### Its size

Without a `width` and a `height`, the photo is half as high as the board, keeps its proportions and lies in the center.

`width` and `height` stretch a photo that has other proportions, and `width` alone leaves the default height. To insert a photo with a given width, take its proportions from the first result:

```ts
const photo = await editor.shapes.image.insert('/images/surf.webp')
const ratio = photo.height() / photo.width()

photo.update({ x: 40, y: 40, width: 480, height: 480 * ratio })
```

## Upload and drop

A `File` from an input goes straight to `insert()`. This one also takes files that are dropped on the board, and puts them where the pointer is:

```ts
const container = document.getElementById('board') as HTMLDivElement

container.addEventListener('dragover', event => event.preventDefault())

container.addEventListener('drop', async event => {
  event.preventDefault()

  const [file] = event.dataTransfer?.files ?? []

  if (!file) {
    return
  }

  const { stage } = editor.board

  stage.setPointersPositions(event)

  const point = editor.board.getPointerPosition()
  const photo = await editor.shapes.image.insert(file)

  photo.update({
    x: point.x - photo.width() / 2,
    y: point.y - photo.height() / 2
  })
})
```

An uploaded file is saved inside the [JSON](https://pikaso.app/docs/json.md), which makes it large. A photo with a URL is saved as that URL. For designs that you store, upload the file first and insert its URL.

## Crop

Pikaso keeps the whole photo, so a crop can be changed at any time, also after the design was saved and loaded.

```ts
image.crop({ x: 20, y: 20, width: 200, height: 100 })
image.startCropping() // lets the user do it
```

See [cropping](https://pikaso.app/docs/cropping.md) for an example, and for how to crop the whole board.

## Round photos

`cornerRadius` rounds the corners. For a circle, make the photo square first, then round it by half of its size:

```ts
const size = Math.min(image.width(), image.height())

editor.history.create(image.node, () => {
  image.crop({
    x: (image.width() - size) / 2,
    y: (image.height() - size) / 2,
    width: size,
    height: size
  })

  image.update({ cornerRadius: size / 2 })
})
```

`history.create()` makes [one step](https://pikaso.app/docs/undo.md) of the two changes.

## Replace a photo

The new photo fills the frame of the old one. The place, the angle, the corners and the filters stay. What doesn't fit in the frame is cut off from the center, never stretched.

```ts
await image.setImage('/images/pizza.webp')
```

It takes the same sources as `insert()` and can be undone. If you call it twice, the last call wins.

## Images of other domains

A browser doesn't let a page export a canvas with an image of another domain, unless that domain allows it. Pikaso therefore asks for images with `crossOrigin: 'anonymous'`, and the other server has to answer with an `Access-Control-Allow-Origin` header. Without it, the image doesn't load.

If you only want to show such an image and never export it, turn that off:

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  image: { crossOrigin: null }
}
```

[Filters](https://pikaso.app/docs/filters.md) read the pixels of an image as well, so they don't work on such an image either.
