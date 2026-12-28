# Selection class

Select shapes, read what is selected, and change all selected shapes at once.

Use it as `editor.selection`. Guides: [Selection and keyboard](https://pikaso.app/docs/selection.md), [Layers](https://pikaso.app/docs/layers.md).

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `list` | [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]` | Represents the list of the selected shapes |
| `transformer` | [`Konva.Transformer`](https://konvajs.org/api/Konva.Transformer.html) | Represents the transformer, which draws the border and the handles |
| `shapes` | [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]` | Returns the list of the selected shapes |
| `isVisible` | `boolean` | Checks whether the border and the handles are visible |
| `isDisabled` | `boolean` | Checks whether nothing can be selected because a drawing tool is active |

## Methods

### getTransformer()

```ts
getTransformer(): Konva.Transformer
```

Returns the transformer, which draws the border and the handles

**Returns** [`Konva.Transformer`](https://konvajs.org/api/Konva.Transformer.html)

### find()

```ts
find(selector: (shape: ShapeModel) => boolean): void
```

Selects all shapes that the function returns `true` for

- `selector` `(shape: `[`ShapeModel`](https://pikaso.app/api/shape-model.md)`) => boolean`: The function that gets each shape

```ts
editor.board.selection.find(shape => shape.type === 'rect')
```

```ts
editor.board.selection.find(shape => shape.node.id() === '<id>')
```

### selectAll()

```ts
selectAll(): void
```

Selects all shapes in the board. The shapes of a group are selected with
their group

```ts
editor.board.selection.selectAll()
```

### deselectAll()

```ts
deselectAll(): void
```

Deselects all shapes in the board

```ts
editor.board.selection.deselectAll()
```

### reselect()

```ts
reselect(): void
```

Selects the selected shapes again and leaves out the ones that are deleted
or hidden

```ts
editor.board.selection.reselect()
```

### multi()

```ts
multi(shapes: ShapeModel[]): void
```

Selects the given shapes instead of the selected ones

- `shapes` [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`

### add()

```ts
add(shape: ShapeModel): void
```

Adds a [shape](https://pikaso.app/api/shape-model.md) to the selection

- `shape` [`ShapeModel`](https://pikaso.app/api/shape-model.md)

### toggle()

```ts
toggle(shape: ShapeModel): void
```

Adds a [shape](https://pikaso.app/api/shape-model.md) to the selection, or removes it if it is
selected

- `shape` [`ShapeModel`](https://pikaso.app/api/shape-model.md)

### deselect()

```ts
deselect(shape: ShapeModel): void
```

Removes a shape from the selection

- `shape` [`ShapeModel`](https://pikaso.app/api/shape-model.md)

### delete()

```ts
delete(): void
```

Deletes all selected shapes

### duplicate()

```ts
duplicate(): ShapeModel[]
```

Duplicates the selected shapes and selects the copies

**Returns** [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`: The new shapes

```ts
editor.selection.duplicate()
```

### bringToFront()

```ts
bringToFront(): void
```

Moves the selected shapes in front of all other shapes of their group or board

```ts
editor.selection.bringToFront()
```

### sendToBack()

```ts
sendToBack(): void
```

Moves the selected shapes behind all other shapes of their group or board.
The background image stays behind them

```ts
editor.selection.sendToBack()
```

### bringForward()

```ts
bringForward(): void
```

Moves the selected shapes in front of the next shape above them

```ts
editor.selection.bringForward()
```

### sendBackward()

```ts
sendBackward(): void
```

Moves the selected shapes behind the next shape below them

```ts
editor.selection.sendBackward()
```

### moveX()

```ts
moveX(value: number): Promise<void>
```

Moves the selected shapes horizontally with a short animation

- `value` `number`: The distance in pixels

### moveY()

```ts
moveY(value: number): Promise<void>
```

Moves the selected shapes vertically with a short animation

- `value` `number`: The distance in pixels

### addFilter()

```ts
addFilter(filters: Filters | Filters[]): void
```

Adds one or multiple filters to the selected shapes

- `filters` [`Filters`](https://pikaso.app/api/filter.md)`  |  `[`Filters`](https://pikaso.app/api/filter.md)`[]`: The [filter](https://pikaso.app/api/filter.md) or a list of them

### removeFilter()

```ts
removeFilter(filters: FilterFunctions | FilterFunctions[]): void
```

Removes one or multiple filters from the selected shapes

- `filters` [`FilterFunctions`](https://pikaso.app/api/filter.md)`  |  `[`FilterFunctions`](https://pikaso.app/api/filter.md)`[]`: The [filter](https://pikaso.app/api/filter.md) or a list of them

### group()

```ts
group(groupName: string): void
```

Creates a group of the selected shapes and selects it

- `groupName` `string`: The group name
