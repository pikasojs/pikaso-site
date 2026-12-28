# ShapeModel class

What every shape on the board can do: change, animate, rotate, flip, hide, copy, delete and more.

Guides: [Shapes](https://pikaso.app/docs/shapes.md), [Layers](https://pikaso.app/docs/layers.md), [Custom shapes](https://pikaso.app/docs/custom-shapes.md).

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `node` | `T` | Represents the Konva node of the shape |
| `config` | [`ShapeConfig`](https://pikaso.app/api/shape-model.md) | Represents the [options](https://pikaso.app/api/shape-model.md) of the shape |
| `isActive` | `boolean` | Returns whether the shape is on the board, not deleted and not hidden |
| `isDeleted` | `boolean` | Returns whether the shape is deleted or not |
| `isVisible` | `any` | Returns whether the shape and its group are visible |
| `isInvisible` | `boolean` | Returns whether the shape or its group is hidden |
| `isSelectable` | `boolean` | Returns whether the user can select the shape |
| `group` | [`Nullable`](https://pikaso.app/api/types.md)`<string>` | Returns the name of the group of the shape, or `null` if it has none |
| `name` | `string` | Returns the name of the shape |
| `filters` | [`Filters`](https://pikaso.app/api/filter.md)`[]` | Returns the list of the filters of the shape |
| `type` | `string` | Returns the type of the shape, such as `rect` |

## Methods

### hasGroup()

```ts
hasGroup(): boolean
```

Returns whether the shape belongs to a group

### flipX()

```ts
flipX(): void
```

Flips the shape horizontally

### flipY()

```ts
flipY(): void
```

Flips the shape vertically

### select()

```ts
select(): void
```

Adds the shape to the selection

### deselect()

```ts
deselect(): void
```

Removes the shape from the selection

### addFilter()

```ts
addFilter(filter: Filters | Filters[]): void
```

Adds one or multiple filters to the shape

- `filter` [`Filters`](https://pikaso.app/api/filter.md)`  |  `[`Filters`](https://pikaso.app/api/filter.md)`[]`: The [filter](https://pikaso.app/api/filter.md) or a list of them

### removeFilter()

```ts
removeFilter(filter: FilterFunctions | FilterFunctions[]): void
```

Removes one or multiple filters from the shape

- `filter` [`FilterFunctions`](https://pikaso.app/api/filter.md)`  |  `[`FilterFunctions`](https://pikaso.app/api/filter.md)`[]`: The [filter](https://pikaso.app/api/filter.md) or a list of them

### delete()

```ts
delete(): void
```

Deletes the shape. An undo or [ShapeModel.undelete](https://pikaso.app/api/shape-model.md) brings it back

### undelete()

```ts
undelete(): void
```

Brings back the deleted shape

### destroy()

```ts
destroy(): void
```

Destroys the shape. Undoing this action is not possible

### duplicate()

```ts
duplicate(attributes?: Partial<P>): this
```

Creates a copy of the shape above the other shapes. The copy stays in the
group of the shape

- `attributes` (optional) `Partial<P>`: The attributes of the copy. It is placed 10 pixels away from the shape by default

**Returns** `this`: The new shape

```ts
const copy = shape.duplicate({ x: 200, y: 100 })
```

### bringToFront()

```ts
bringToFront(): void
```

Moves the shape in front of all other shapes of its group or board

```ts
shape.bringToFront()
```

### sendToBack()

```ts
sendToBack(): void
```

Moves the shape behind all other shapes of its group or board.
The background image stays behind it

```ts
shape.sendToBack()
```

### bringForward()

```ts
bringForward(): void
```

Moves the shape in front of the next shape above it

```ts
shape.bringForward()
```

### sendBackward()

```ts
sendBackward(): void
```

Moves the shape behind the next shape below it

```ts
shape.sendBackward()
```

### rotate()

```ts
rotate(theta: number): void
```

Rotates the shape around its center

- `theta` `number`: The angle in degrees. It is the new angle, not a step

### x()

```ts
x(): number
```

Returns `x` position of the shape

### y()

```ts
y(): number
```

Returns `y` position of the shape

### width()

```ts
width(): number
```

Returns `width` of the shape

### height()

```ts
height(): number
```

Returns `height` of the shape

### scale()

```ts
scale(): Konva.Vector2d
```

Returns `scale` value of the shape

### scaleX()

```ts
scaleX(): number
```

Returns `scaleX` value of the shape

### scaleY()

```ts
scaleY(): number
```

Returns `scaleY` value of the shape

### show()

```ts
show(): Konva.Shape | Konva.Group
```

Shows the shape if it is hidden

**Returns** [`Konva.Shape`](https://konvajs.org/api/Konva.Shape.html)`  |  `[`Konva.Group`](https://konvajs.org/api/Konva.Group.html)

### hide()

```ts
hide(): Konva.Shape | Konva.Group
```

Hides the shape. It stays on the board

**Returns** [`Konva.Shape`](https://konvajs.org/api/Konva.Shape.html)`  |  `[`Konva.Group`](https://konvajs.org/api/Konva.Group.html)

### update()

```ts
update(attributes: Partial<P>): void
```

Changes attributes of the shape

- `attributes` `Partial<P>`: The new attributes

### to()

```ts
to(attributes: Partial<P> & HistoryAnimation): Promise<void>
```

Changes attributes of the shape with an animation

- `attributes` `Partial<P> & `[`HistoryAnimation`](https://pikaso.app/api/history.md): The new attributes and the options of the animation, see [HistoryAnimation](https://pikaso.app/api/history.md)

**Returns** `Promise<void>`: A promise that resolves when the animation finishes

## new ShapeModel()

```ts
new ShapeModel<
  T extends Konva.Shape | Konva.Group = Konva.Shape | Konva.Group,
  P extends Konva.ShapeConfig = Konva.ShapeConfig
>(
  board: Board,
  node: T,
  config?: ShapeConfig
)
```

Creates a new shape

- `board` [`Board`](https://pikaso.app/api/board.md)
- `node` `T`: The Konva node
- `config` (optional) [`ShapeConfig`](https://pikaso.app/api/shape-model.md)

## Kinds

| Class | Node | Options |
| --- | --- | --- |
| [`TextModel`](https://pikaso.app/api/text-model.md) | [`Konva.Text`](https://konvajs.org/api/Konva.Text.html) | [`TextConfig`](https://pikaso.app/api/text-model.md) |
| [`LabelModel`](https://pikaso.app/api/label-model.md) | [`Konva.Label`](https://konvajs.org/api/Konva.Label.html) | [`Konva.LabelConfig`](https://konvajs.org/api/Konva.Label.html) |
| [`ImageModel`](https://pikaso.app/api/image-model.md) | [`Konva.Image`](https://konvajs.org/api/Konva.Image.html) | [`Konva.ImageConfig`](https://konvajs.org/api/Konva.Image.html) |
| `RectModel` | [`Konva.Rect`](https://konvajs.org/api/Konva.Rect.html) | [`Konva.RectConfig`](https://konvajs.org/api/Konva.Rect.html) |
| `CircleModel` | [`Konva.Circle`](https://konvajs.org/api/Konva.Circle.html) | [`Konva.CircleConfig`](https://konvajs.org/api/Konva.Circle.html) |
| `EllipseModel` | [`Konva.Ellipse`](https://konvajs.org/api/Konva.Ellipse.html) | [`Konva.EllipseConfig`](https://konvajs.org/api/Konva.Ellipse.html) |
| `TriangleModel` | [`Konva.RegularPolygon`](https://konvajs.org/api/Konva.RegularPolygon.html) | [`TriangleConfig`](https://pikaso.app/api/drawers.md) |
| `PolygonModel` | [`Konva.RegularPolygon`](https://konvajs.org/api/Konva.RegularPolygon.html) | [`Konva.RegularPolygonConfig`](https://konvajs.org/api/Konva.RegularPolygon.html) |
| `LineModel` | [`Konva.Line`](https://konvajs.org/api/Konva.Line.html) | [`Konva.LineConfig`](https://konvajs.org/api/Konva.Line.html) |
| `ArrowModel` | [`Konva.Arrow`](https://konvajs.org/api/Konva.Arrow.html) | [`Konva.ArrowConfig`](https://konvajs.org/api/Konva.Arrow.html) |
| `SvgModel` | [`Konva.Path`](https://konvajs.org/api/Konva.Path.html) | [`Konva.PathConfig`](https://konvajs.org/api/Konva.Path.html) |
| [`GroupModel`](https://pikaso.app/api/groups.md) | [`Konva.Group`](https://konvajs.org/api/Konva.Group.html) | [`Konva.ContainerConfig`](https://konvajs.org/api/Konva.Container.html) |

## ShapeConfig

The options of a shape on the board

| Name | Type | Description |
| --- | --- | --- |
| `transformer?` | [`Konva.TransformerConfig`](https://konvajs.org/api/Konva.Transformer.html) | The options of the handles while the shape is selected |
| `selectable?` | `boolean` | Whether the user can select the shape. It is `selection.interactive` of the settings by default |
| `history?` | `boolean` | Whether inserting the shape is a step of the history |
| `internal?` | `boolean` | Whether the shape is a part of the editor, such as the background. It is not in the list of the shapes |

## Arrangement

Where a shape moves among the other shapes

```ts
type Arrangement = 'front' | 'back' | 'forward' | 'backward'
```
