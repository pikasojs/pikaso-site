# Settings

Everything is optional, except `container` in the browser. Your settings are merged into the defaults, so you only write what you change. A list replaces the default list.

```ts
import Pikaso from 'pikaso'

const editor = new Pikaso({
  container: document.getElementById('board') as HTMLDivElement,
  width: 1080,
  height: 1350,
  selection: {
    transformer: { borderStroke: '#e5484d' }
  },
  history: { limit: 50 }
})
```

## Board

| Setting                    | Default                   |                                                                                                                                |
| -------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `container`                |                           | The element that the board goes in                                                                                             |
| `width`, `height`          | the size of the container | The size of the design in pixels. If it is larger than the container, see [below](#a-design-that-is-larger-than-its-container) |
| `containerClassName`       | `'pikaso'`                | The class of the board's element                                                                                               |
| `disableCanvasContextMenu` | `true`                    | Turns off the browser's right-click menu on the board                                                                          |
| `image.crossOrigin`        | `'anonymous'`             | How [images of other domains](https://pikaso.app/docs/images.md) are requested                                             |
| `text.editable`            | `true`                    | Whether a double click [edits a text](https://pikaso.app/docs/text.md)                                                        |

### A design that is larger than its container

A post of 1080 by 1350 pixels doesn't fit on most screens. Give the board the size of the design, and call `rescale()` once. It shows the whole board as large as fits, and the design keeps its real size for the export and the JSON:

```ts
import Pikaso from 'pikaso'

const editor = new Pikaso({
  container: document.getElementById('board') as HTMLDivElement,
  width: 1080,
  height: 1350
})

editor.rescale()
```

Call it again when the [container changes its size](https://pikaso.app/docs/frameworks.md). `rescale()` only makes a board smaller, never larger than its real size.

## Selection

| Setting                           | Default            |                                                                                                                                 |
| --------------------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `selection.interactive`           | `true`             | Set it to `false` for a board that only shows a design                                                                          |
| `selection.keyboard.enabled`      | `true`             | Turns the keys of the selection on or off                                                                                       |
| `selection.keyboard.movingSpaces` | `5`                | How far an arrow key moves the selection                                                                                        |
| `selection.keyboard.map`          | [see below](#keys) | The keys of each action                                                                                                         |
| `selection.transformer`           |                    | The look of the border and the handles, with the options of [Konva.Transformer](https://konvajs.org/api/Konva.Transformer.html) |
| `selection.zone`                  |                    | The look of the area that you drag to select                                                                                    |

One color changes the border, the handles, the outlines and the zone. The sizes are pixels of the screen, so the handles look the same on a board of any size.

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  selection: {
    transformer: {
      borderStroke: '#e5484d',
      anchorSize: 14
    }
  }
}
```

### Keys

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  selection: {
    keyboard: {
      enabled: true,
      movingSpaces: 10,
      map: {
        delete: ['Backspace', 'Delete'],
        moveLeft: ['ArrowLeft'],
        moveRight: ['ArrowRight'],
        moveUp: ['ArrowUp'],
        moveDown: ['ArrowDown'],
        deselect: ['Escape']
      }
    }
  }
}
```

## Undo

| Setting                    | Default |                                                       |
| -------------------------- | ------- | ----------------------------------------------------- |
| `history.limit`            | `100`   | How many steps can be undone                          |
| `history.keyboard.enabled` | `true`  | Whether Ctrl+Z or Cmd+Z undoes, and with Shift redoes |

## Drawing, snapping and cropping

| Setting                           | Default |                                                                                          |
| --------------------------------- | ------- | ---------------------------------------------------------------------------------------- |
| `drawing.autoSelect`              | `false` | Selects a shape once it is [drawn](https://pikaso.app/docs/drawing.md)                                       |
| `drawing.keyboard.cancelOnEscape` | `true`  | Whether Escape stops drawing                                                             |
| `snapToGrid`                      | `null`  | The look of the [snap lines](https://pikaso.app/docs/snapping.md). Set it to turn snapping on from the start |
| `cropper`                         |         | The defaults for [cropping the board](https://pikaso.app/docs/cropping.md)                       |
| `transformer`                     |         | Defaults for the handles of the selection and of the crop box                            |

## Size tag

A small tag can show the size of a shape while it is drawn, selected or resized. It is off by default. See [size tag](https://pikaso.app/docs/size-tag.md).

```ts
import type { Settings } from 'pikaso'

const settings: Settings = {
  measurement: {
    margin: 20,
    background: { fill: '#2a033a', cornerRadius: 5 },
    text: { fill: '#fff', padding: 6, fontSize: 14 }
  }
}
```

## Several editors on one page

Each editor listens to the keyboard of the whole page. If a page has more than one, turn the keys on only for the one that is in use:

```ts
const setKeyboard = (enabled: boolean) => {
  const { selection, history } = editor.board.settings

  if (selection?.keyboard) {
    selection.keyboard.enabled = enabled
  }

  if (history?.keyboard) {
    history.keyboard.enabled = enabled
  }
}
```
