# Board class

The canvas: its size, its shapes and the Konva stage and layer below them.

Use it as `editor.board`. Guides: [Board and background](https://pikaso.app/docs/board.md).

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `stage` | [`Konva.Stage`](https://konvajs.org/api/Konva.Stage.html) | The stage that contains all layers |
| `layer` | [`Konva.Layer`](https://konvajs.org/api/Konva.Layer.html) | The main layer that contains all shapes and transformers |
| `container` | `HTMLDivElement \| undefined` | The element of the page that the board is in |
| `settings` | [`Settings`](https://pikaso.app/api/settings.md) | The [Settings](https://pikaso.app/api/settings.md) with the defaults |
| `background` | [`Background`](https://pikaso.app/api/background.md) | The [Background](https://pikaso.app/api/background.md) with its image and its overlay. The image and the overlay are shapes that are not selectable. They are available as `background.image` and `background.overlay` |
| `selection` | [`Selection`](https://pikaso.app/api/selection.md) | The [Selection](https://pikaso.app/api/selection.md). It is the same as `editor.selection` |
| `activeDrawing` | `string \| null` | The name of the drawing tool that is active, or `null`. It is changed by the [ShapeDrawer](https://pikaso.app/api/drawers.md) |
| `events` | [`Events`](https://pikaso.app/api/events.md) | The [Events](https://pikaso.app/api/events.md) of the editor |
| `history` | [`History`](https://pikaso.app/api/history.md) | The [History](https://pikaso.app/api/history.md) of the editor |
| `groups` | [`Groups`](https://pikaso.app/api/groups.md) | The [Groups](https://pikaso.app/api/groups.md) of the shapes |
| `zoom` | [`Zoom`](https://pikaso.app/api/zoom.md) | The [Zoom](https://pikaso.app/api/zoom.md) of the board |
| `snapGrid` | [`SnapGrid`](https://pikaso.app/api/snap-grid.md) | The [SnapGrid](https://pikaso.app/api/snap-grid.md) of the board |
| `signal` | `AbortSignal` | Returns the signal that aborts when the board is destroyed. The listeners outside of the stage have to use it |
| `shapes` | [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]` | Returns all created shapes |
| `activeShapes` | [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]` | Returns all created shapes except deleted and hidden shapes |

## Methods

### getDimensions()

```ts
getDimensions(): Dimensions
```

Returns the size of the board without its rotation

**Returns** [`Dimensions`](https://pikaso.app/api/types.md)

See [Rotation.transform](https://pikaso.app/api/rotation.md) which changes the size of the stage

### getPointerPosition()

```ts
getPointerPosition(): Point
```

Returns the position of the pointer on the board. Unlike the position on
the stage, it does not depend on the zoom

**Returns** [`Point`](https://pikaso.app/api/types.md)

```ts
const { x, y } = editor.board.getPointerPosition()
```

### getNodes()

```ts
getNodes(): (Konva.Shape | Konva.Group)[]
```

Returns all nodes in the main layer including background nodes

**Returns** `(`[`Konva.Shape`](https://konvajs.org/api/Konva.Shape.html)`  |  `[`Konva.Group`](https://konvajs.org/api/Konva.Group.html)`)[]`

### find()

```ts
find(id: string): ShapeModel | undefined
```

Returns the shape with the given `id`, or `undefined` if there is none. The
background is included and deleted shapes are not

- `id` `string`: The id of the shape

**Returns** [`ShapeModel`](https://pikaso.app/api/shape-model.md)` | undefined`

```ts
editor.board.find('price')?.update({ fill: 'white' })
```

### addShape()

```ts
addShape(shape: ShapeModel): void
```

Adds a new shape to the list of the shapes

- `shape` [`ShapeModel`](https://pikaso.app/api/shape-model.md)

### removeShape()

```ts
removeShape(shape: ShapeModel): void
```

Removes a shape from the list of the shapes

- `shape` [`ShapeModel`](https://pikaso.app/api/shape-model.md)

### setShapes()

```ts
setShapes(shapes: ShapeModel[]): void
```

Updates list of the shapes

- `shapes` [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`

### rescale()

```ts
rescale(): void
```

Fits the board into its container. The board is never larger than its real
size

### setActiveDrawing()

```ts
setActiveDrawing(drawType: string | null): void
```

Changes the active drawing mode

- `drawType` `string | null`: The name of the drawing tool, or `null` to stop

### getContainerTransform()

```ts
getContainerTransform(): string | undefined
```

Returns the CSS transform that fits the board into its container

**Returns** `string | undefined`: The transform, or `undefined` in NodeJs

### draw()

```ts
draw(): void
```

Redraws the main layer

### gc()

```ts
gc(): void
```

Destroys the deleted shapes to free up memory. They cannot be restored
after that

### onHistoryChange()

```ts
onHistoryChange(step: HistoryStep): void
```

Updates the selection and emits the events of an undone or redone step

- `step` [`HistoryStep`](https://pikaso.app/api/history.md)

### destroy()

```ts
destroy(): void
```

Destroys the stage and stops listening to the page. The board cannot be
used after that
