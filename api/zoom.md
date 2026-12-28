# Zoom class

Zoom and pan the board, or fit shapes into the view.

Use it as `editor.zoom`. Guides: [Zoom and pan](https://pikaso.app/docs/zoom.md).

## Examples

Zooms with the mouse wheel around the pointer:

```ts
editor.board.stage.on('wheel', e => {
  e.evt.preventDefault()

  editor.zoom.by(
    e.evt.deltaY > 0 ? 0.9 : 1.1,
    editor.board.stage.getPointerPosition()
  )
})
```

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `scale` | `number` | Returns the current scale. `1` is the normal size |
| `isActive` | `boolean` | Returns whether zooming is active or not |

## Methods

### enable()

```ts
enable(): void
```

Enables zooming

### disable()

```ts
disable(): void
```

Goes back to the normal size and position and disables zooming. The
[Cropper](https://pikaso.app/api/cropper.md) uses it, because it works on the whole board

### to()

```ts
to(scale: number, point?: Nullable<Point>): void
```

Zooms to the given scale

- `scale` `number`: The new scale. `1` is the normal size
- `point` (optional) [`Nullable`](https://pikaso.app/api/types.md)`<`[`Point`](https://pikaso.app/api/types.md)`>`: The point of the stage that stays in its place. It is the center of the stage by default

```ts
editor.zoom.to(2)
```

### by()

```ts
by(ratio: number, point?: Nullable<Point>): void
```

Multiplies the current scale by the given ratio

- `ratio` `number`: The ratio. A value greater than `1` zooms in
- `point` (optional) [`Nullable`](https://pikaso.app/api/types.md)`<`[`Point`](https://pikaso.app/api/types.md)`>`: The point of the stage that stays in its place

```ts
editor.zoom.by(1.1)
```

### pan()

```ts
pan(distance: Point): void
```

Moves the board

- `distance` [`Point`](https://pikaso.app/api/types.md): The distance in pixels of the stage

```ts
editor.zoom.pan({ x: 50, y: 0 })
```

### fit()

```ts
fit(shapes?: ShapeModel[]): void
```

Zooms and centers the board to show the given shapes

- `shapes` (optional) [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`: List of the [Shapes](https://pikaso.app/api/shape-model.md). It is all of the active shapes by default

```ts
editor.zoom.fit(editor.selection.list)
```

### reset()

```ts
reset(): void
```

Goes back to the normal size and position

```ts
editor.zoom.reset()
```

### getRect()

```ts
getRect(): Point & Dimensions
```

Returns the position and size of the board on the stage

**Returns** [`Point`](https://pikaso.app/api/types.md)`  &  `[`Dimensions`](https://pikaso.app/api/types.md)

```ts
const { x, y, width, height } = editor.zoom.getRect()
```

### runWithoutZoom()

```ts
runWithoutZoom<T>(action: () => T): T
```

Runs an action while the board has its normal size and position

- `action` `() => T`: The function that needs the board without zoom

**Returns** `T`: The value that the action returns

```ts
const url = editor.zoom.runWithoutZoom(() => editor.board.stage.toDataURL())
```

## ZoomView

The position and the scale of a zoomed board

Extends [`Point`](https://pikaso.app/api/types.md).

| Name | Type |
| --- | --- |
| `scaleX` | `number` |
| `scaleY` | `number` |
