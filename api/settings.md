# Settings and defaults

All options that you can pass to a new editor, with their types and defaults.

Guides: [Settings](https://pikaso.app/docs/settings.md).

## Settings

The settings of a new editor. The ones that are left out have a default

```ts
type Settings = Partial<BaseSettings>
```

See [`BaseSettings`](https://pikaso.app/api/settings.md).

## BaseSettings

All settings of the editor

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `container?` | `HTMLDivElement` |  | The element that the board goes in. Only NodeJs works without it |
| `width` | `number` |  | The width of the board in pixels. It is the one of the container by default |
| `height` | `number` |  | The height of the board in pixels. It is the one of the container by default |
| `disableCanvasContextMenu` | `boolean` | `true` | Whether the menu of the browser stays closed on a right click |
| `containerClassName` | `string` | `'pikaso'` | The class of the element of the board |
| `transformer` | [`Konva.TransformerConfig`](https://konvajs.org/api/Konva.Transformer.html) |  | The options of the handles of the selection and of the crop frame |
| `cropper` | `Partial<`[`CropperOptions`](https://pikaso.app/api/cropper.md)`>` |  | The default options of [Cropper.start](https://pikaso.app/api/cropper.md) |
| `snapToGrid` | [`Nullable`](https://pikaso.app/api/types.md)`<`[`Konva.LineConfig`](https://konvajs.org/api/Konva.Line.html)`>` | `null` | The style of the guide lines. The snap grid is active from the start if it is set |
| `image.crossOrigin` | [`Nullable`](https://pikaso.app/api/types.md)`<string>` | `'anonymous'` | How the images of other domains are requested |
| `drawing.autoSelect` | `boolean` | `false` | Whether a shape is selected after it is drawn |
| `drawing.keyboard.cancelOnEscape` | `boolean` | `true` | Whether the Escape key stops drawing |
| `selection.interactive` | `boolean` | `true` | Whether the user can select and move the shapes |
| `selection.keyboard.enabled` | `boolean` | `true` | Whether the keys work on the selected shapes |
| `selection.keyboard.movingSpaces` | `number` | `5` | The distance in pixels that an arrow key moves the shapes |
| `selection.keyboard.map.delete?` | `string[]` | `['Backspace', 'Delete']` | Deletes the shapes |
| `selection.keyboard.map.moveLeft?` | `string[]` | `['ArrowLeft']` | Moves the shapes to the left |
| `selection.keyboard.map.moveRight?` | `string[]` | `['ArrowRight']` | Moves the shapes to the right |
| `selection.keyboard.map.moveUp?` | `string[]` | `['ArrowUp']` | Moves the shapes up |
| `selection.keyboard.map.moveDown?` | `string[]` | `['ArrowDown']` | Moves the shapes down |
| `selection.keyboard.map.deselect?` | `string[]` | `['Escape']` | Deselects the shapes |
| `selection.transformer` | [`Konva.TransformerConfig`](https://konvajs.org/api/Konva.Transformer.html) |  | The options of the handles. The sizes are pixels of the screen, and the color of `borderStroke` is also used for the edge of the handles, the outlines and the zone. The options of `transformer` are the default |
| `selection.zone` | [`Konva.RectConfig`](https://konvajs.org/api/Konva.Rect.html) |  | The options of the area that selects the shapes in it |
| `text.editable` | `boolean` | `true` | Whether a double click edits the texts and the labels |
| `history.limit` | `number` | `100` | The number of steps that can be undone |
| `history.keyboard.enabled` | `boolean` | `true` | Whether Ctrl+Z or Cmd+Z undoes, and with Shift redoes |
| `measurement.margin` | `number` |  | The distance between the shape and the tag in pixels |
| `measurement.background` | [`Konva.TagConfig`](https://konvajs.org/api/Konva.Tag.html) |  | The style of the tag |
| `measurement.text` | [`Konva.TextConfig`](https://konvajs.org/api/Konva.Text.html) |  | The style of the size |

## defaultSettings

The default settings of the editor

```ts
const defaultSettings = {
  disableCanvasContextMenu: true,
  containerClassName: 'pikaso',
  transformer: {
    borderDash: [15, 10],
    borderStroke: '#fff',
    borderStrokeWidth: 3,
    anchorSize: 15,
    anchorFill: '#fff',
    anchorStroke: '#fff',
    anchorStrokeWidth: 1,
    anchorCornerRadius: 30
  },
  snapToGrid: null,
  image: { crossOrigin: 'anonymous' },
  cropper: {
    circular: false,
    fixed: false,
    keepRatio: true,
    aspectRatio: 1,
    minWidth: 100,
    minHeight: 100,
    marginRatio: 1.1,
    overlay: { color: '#262626', opacity: 0.5 },
    guides: { show: true, count: 3, color: '#fff', width: 1, dash: [15, 10] }
  },
  drawing: { autoSelect: false, keyboard: { cancelOnEscape: true } },
  selection: {
    interactive: true,
    keyboard: {
      enabled: true,
      movingSpaces: 5,
      map: {
        delete: ['Backspace', 'Delete'],
        moveLeft: ['ArrowLeft'],
        moveRight: ['ArrowRight'],
        moveUp: ['ArrowUp'],
        moveDown: ['ArrowDown'],
        deselect: ['Escape']
      }
    },
    transformer: {
      borderDash: [],
      borderStroke: '#1a73f0',
      borderStrokeWidth: 1.5,
      anchorSize: 12,
      anchorFill: '#fff',
      anchorStrokeWidth: 1.5,
      anchorCornerRadius: 30,
      rotateLineVisible: false,
      rotateAnchorOffset: 26,
      rotateAnchorCursor: 'grab'
    },
    zone: { strokeWidth: 1 }
  },
  text: { editable: true },
  history: { limit: 100, keyboard: { enabled: true } },
  measurement: null
}
```

## defaultTransformerSettings

The default options of the handles

```ts
const defaultTransformerSettings = {
  borderDash: [15, 10],
  borderStroke: '#fff',
  borderStrokeWidth: 3,
  anchorSize: 15,
  anchorFill: '#fff',
  anchorStroke: '#fff',
  anchorStrokeWidth: 1,
  anchorCornerRadius: 30
}
```
