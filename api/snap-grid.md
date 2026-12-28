# SnapGrid class

Snap shapes to each other while they are dragged, and style the guide lines.

Use it as `editor.snapGrid`. Guides: [Snapping](https://pikaso.app/docs/snapping.md).

## Examples

```ts
editor.snapGrid.setOffset(10)
```

```ts
editor.snapGrid.setOptions({ stroke: '#fff', strokeWidth: 2 })
```

```ts
editor.snapGrid.disable()
```

```ts
editor.snapGrid.enable()
```

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `isActive` | `boolean` | Returns whether the snap grid is active or not |

## Methods

### setOptions()

```ts
setOptions(options: Konva.LineConfig): void
```

Changes the style of the guide lines

- `options` [`Konva.LineConfig`](https://konvajs.org/api/Konva.Line.html): The attributes of the lines

```ts
editor.snapGrid.setOptions({ stroke: '#262626', strokeWidth: 2 })
```

### setOffset()

```ts
setOffset(offset: number): void
```

Changes how close a shape has to be to a line to snap to it

- `offset` `number`: The distance in pixels

```ts
editor.snapGrid.setOffset(5)
```

### enable()

```ts
enable(): void
```

Enables the snap grid

### disable()

```ts
disable(): void
```

Disables the snap grid

### copy()

```ts
copy(snapGrid: SnapGrid): void
```

Takes over the state and the options of another snap grid

- `snapGrid` [`SnapGrid`](https://pikaso.app/api/snap-grid.md): The [SnapGrid](https://pikaso.app/api/snap-grid.md) of the replaced board

### snap()

```ts
snap(shape: ShapeModel): void
```

Moves the dragged shapes to the nearest lines and draws these lines. All
of the dragged shapes move as one

- `shape` [`ShapeModel`](https://pikaso.app/api/shape-model.md): The dragged [shape](https://pikaso.app/api/shape-model.md)

### stop()

```ts
stop(shape: ShapeModel): void
```

Removes the guide lines when the drag of the shape ends

- `shape` [`ShapeModel`](https://pikaso.app/api/shape-model.md): The dragged [shape](https://pikaso.app/api/shape-model.md)

## GuideLine

A line that a dragged shape snaps to

| Name | Type | Description |
| --- | --- | --- |
| `stop` | `number` | The position of the line on the stage |
| `distance` | `number` | The distance that the shape has to move |
| `orientation` | [`Orientation`](https://pikaso.app/api/snap-grid.md) | The direction of the line |

## LineStops

The positions that the shapes can snap to

```ts
type LineStops = Record<Orientation, number[]>
```

See [`Orientation`](https://pikaso.app/api/snap-grid.md).

## Orientation

The direction of a guide line

```ts
type Orientation = 'vertical' | 'horizontal'
```
