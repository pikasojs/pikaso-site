# Drawers

Insert a shape with your code, or let people draw it. Each kind of shape has its own drawer in editor.shapes.

Guides: [Shapes](https://pikaso.app/docs/shapes.md), [Drawing](https://pikaso.app/docs/drawing.md), [Custom shapes](https://pikaso.app/docs/custom-shapes.md).

## Kinds

| Class | Use it as | Options | `insert()` returns |
| --- | --- | --- | --- |
| `TextDrawer` | `editor.shapes.text` | [`TextConfig`](https://pikaso.app/api/text-model.md) | [`TextModel`](https://pikaso.app/api/text-model.md) |
| [`LabelDrawer`](https://pikaso.app/api/drawers.md) | `editor.shapes.label` |  | [`LabelModel`](https://pikaso.app/api/label-model.md) |
| [`ImageDrawer`](https://pikaso.app/api/drawers.md) | `editor.shapes.image` |  | `Promise<`[`ImageModel`](https://pikaso.app/api/image-model.md)`>` |
| `RectDrawer` | `editor.shapes.rect` | [`Konva.RectConfig`](https://konvajs.org/api/Konva.Rect.html) | [`RectModel`](https://pikaso.app/api/shape-model.md) |
| `CircleDrawer` | `editor.shapes.circle` | [`Konva.CircleConfig`](https://konvajs.org/api/Konva.Circle.html) | [`CircleModel`](https://pikaso.app/api/shape-model.md) |
| `EllipseDrawer` | `editor.shapes.ellipse` | [`Konva.EllipseConfig`](https://konvajs.org/api/Konva.Ellipse.html) | [`EllipseModel`](https://pikaso.app/api/shape-model.md) |
| `TriangleDrawer` | `editor.shapes.triangle` | [`TriangleConfig`](https://pikaso.app/api/drawers.md) | [`TriangleModel`](https://pikaso.app/api/shape-model.md) |
| `PolygonDrawer` | `editor.shapes.polygon` | [`Konva.RegularPolygonConfig`](https://konvajs.org/api/Konva.RegularPolygon.html) | [`PolygonModel`](https://pikaso.app/api/shape-model.md) |
| `LineDrawer` | `editor.shapes.line` | [`Konva.LineConfig`](https://konvajs.org/api/Konva.Line.html) | [`LineModel`](https://pikaso.app/api/shape-model.md) |
| `ArrowDrawer` | `editor.shapes.arrow` | [`Konva.ArrowConfig`](https://konvajs.org/api/Konva.Arrow.html) | [`ArrowModel`](https://pikaso.app/api/shape-model.md) |
| `PencilDrawer` | `editor.shapes.pencil` | [`Konva.LineConfig`](https://konvajs.org/api/Konva.Line.html) |  |
| `SvgDrawer` | `editor.shapes.svg` | [`Konva.PathConfig`](https://konvajs.org/api/Konva.Path.html) | [`SvgModel`](https://pikaso.app/api/shape-model.md) |

## ShapeDrawer

Inserts shapes and lets the user draw them. A custom shape has its own drawer
that extends this class

```ts
editor.shapes.circle.insert({ x: 100, y: 100, radius: 10, fill: 'red' })
```

```ts
editor.shapes.circle.draw()
```

```ts
editor.shapes.circle.stopDrawing()
```

| Name | Type | Description |
| --- | --- | --- |
| `config` | `Partial<P>` | Represents the attributes of the shape that is drawn |
| `startPoint` | [`Point`](https://pikaso.app/api/types.md) | Represents the point where the user starts to draw |
| `node` | `T \| null` | Represents the node that is drawn, or the last one |
| `isDrawing` | `boolean` | Checks whether the drawing tool is active |

### ShapeDrawer.insert()

```ts
insert(config: Konva.ShapeConfig): ShapeModel<T>
```

Creates a new shape and adds it to the [Board](https://pikaso.app/api/board.md)

- `config` [`Konva.ShapeConfig`](https://konvajs.org/api/Konva.Shape.html): The attributes of the shape

**Returns** [`ShapeModel`](https://pikaso.app/api/shape-model.md)`<T>`: The created [ShapeModel](https://pikaso.app/api/shape-model.md)

### ShapeDrawer.draw()

```ts
draw(config: Partial<P>): void
```

Lets the user draw the shape on the board

- `config` `Partial<P>`: The attributes of the shape, such as its color

### ShapeDrawer.stopDrawing()

```ts
stopDrawing(): void
```

Stops drawing

### ShapeDrawer.getShapePosition()

```ts
getShapePosition(): { x: number; y: number }
```

Returns the position of the shape that is drawn

**Returns** `{ x: number; y: number }`: The position as a [Point](https://pikaso.app/api/types.md)

### new ShapeDrawer()

```ts
new ShapeDrawer<T extends Konva.Shape, P extends Konva.ShapeConfig>(
  board: Board,
  drawType: string,
  options?: DrawingOptions
)
```

Creates a drawer

- `board` [`Board`](https://pikaso.app/api/board.md)
- `drawType` `string`: The name of the drawing tool
- `options` (optional) [`DrawingOptions`](https://pikaso.app/api/drawers.md)

## ImageDrawer

Use it as `editor.shapes.image`.

Inserts images. It is available as `editor.shapes.image`

### ImageDrawer.insert()

```ts
insert(
  image: string | Konva.Image | File,
  config?: Partial<Konva.ImageConfig>
): Promise<ImageModel>
```

Inserts a new image into the board

- `image` `string | `[`Konva.Image`](https://konvajs.org/api/Konva.Image.html)` | File`: The file, the url or the node of the image
- `config` (optional) `Partial<`[`Konva.ImageConfig`](https://konvajs.org/api/Konva.Image.html)`>`: The attributes of the image

**Returns** `Promise<`[`ImageModel`](https://pikaso.app/api/image-model.md)`>`: The new shape

## LabelDrawer

Use it as `editor.shapes.label`.

Inserts texts with a background. It is available as `editor.shapes.label`

### LabelDrawer.insert()

```ts
insert(configuration: {
  container: Konva.LabelConfig
  text: TextConfig
  tag?: Konva.TagConfig
  config?: LabelConfig
}): LabelModel
```

Inserts a new label into the board

- `configuration` `{ container: `[`Konva.LabelConfig`](https://konvajs.org/api/Konva.Label.html)`; text: `[`TextConfig`](https://pikaso.app/api/text-model.md)`; tag?: `[`Konva.TagConfig`](https://konvajs.org/api/Konva.Tag.html)`; config?: `[`LabelConfig`](https://pikaso.app/api/label-model.md)` }`: The configuration of the label

**Returns** [`LabelModel`](https://pikaso.app/api/label-model.md)

## Tag

A small tag with the size of a shape, such as `200 × 100`. It is not a part
of the design

| Name | Type | Description |
| --- | --- | --- |
| `node` | [`Konva.Label`](https://konvajs.org/api/Konva.Label.html) | Represents the main container that includes background and text nodes |
| `position` | [`Point`](https://pikaso.app/api/types.md) | Moves the tag above everything else and to the given position |
| `text` | `string` | Changes the text of the tag |

### Tag.show()

```ts
show(): void
```

Shows the tag

### Tag.hide()

```ts
hide(): void
```

Hides the tag

### Tag.measure()

```ts
measure(
  node: Nullable<Konva.Shape | Konva.Group | Konva.Transformer>,
  rect?: Dimensions & Point,
  space?: number
): void
```

Shows the size of the given node below it

- `node` [`Nullable`](https://pikaso.app/api/types.md)`<`[`Konva.Shape`](https://konvajs.org/api/Konva.Shape.html)`  |  `[`Konva.Group`](https://konvajs.org/api/Konva.Group.html)`  |  `[`Konva.Transformer`](https://konvajs.org/api/Konva.Transformer.html)`>`: The target node
- `rect` (optional) [`Dimensions`](https://pikaso.app/api/types.md)`  &  `[`Point`](https://pikaso.app/api/types.md): The position and the size of the node, if they are known
- `space` (optional) `number`: The space below the node that is not free. Default: `0`

### new Tag()

```ts
new Tag(board: Board, defaultVisible?: boolean)
```

Creates a new tag object

- `board` [`Board`](https://pikaso.app/api/board.md)
- `defaultVisible` (optional) `boolean`: Indicates whether a tag is visible by default or not. Default: `false`

## BaseShapes

The shapes that every editor has in `editor.shapes`

| Name | Type |
| --- | --- |
| `line` | [`LineDrawer`](https://pikaso.app/api/drawers.md) |
| `rect` | [`RectDrawer`](https://pikaso.app/api/drawers.md) |
| `arrow` | [`ArrowDrawer`](https://pikaso.app/api/drawers.md) |
| `label` | [`LabelDrawer`](https://pikaso.app/api/drawers.md) |
| `image` | [`ImageDrawer`](https://pikaso.app/api/drawers.md) |
| `circle` | [`CircleDrawer`](https://pikaso.app/api/drawers.md) |
| `ellipse` | [`EllipseDrawer`](https://pikaso.app/api/drawers.md) |
| `triangle` | [`TriangleDrawer`](https://pikaso.app/api/drawers.md) |
| `polygon` | [`PolygonDrawer`](https://pikaso.app/api/drawers.md) |
| `text` | [`TextDrawer`](https://pikaso.app/api/drawers.md) |
| `pencil` | [`PencilDrawer`](https://pikaso.app/api/drawers.md) |
| `svg` | [`SvgDrawer`](https://pikaso.app/api/drawers.md) |

## DrawType

The names of the drawing tools, as in [Board.activeDrawing](https://pikaso.app/api/board.md)

```ts
enum DrawType {
  Svg = 'Svg',
  Text = 'Text',
  Pencil = 'Pencil',
  Line = 'Line',
  Arrow = 'Arrow',
  Circle = 'Circle',
  Rect = 'Rect',
  Ellipse = 'Ellipse',
  Polygon = 'Polygon',
  Triangle = 'Triangle'
}
```

## DrawingOptions

The options of a [ShapeDrawer](https://pikaso.app/api/drawers.md)

| Name | Type | Description |
| --- | --- | --- |
| `measurement?` | `boolean` | Whether the size of the shape is shown while the user draws it. The `measurement` of the settings has to be set too |

## TriangleConfig

The attributes of a triangle

Extends `Omit<`[`Konva.RegularPolygonConfig`](https://konvajs.org/api/Konva.RegularPolygon.html)`, 'sides'>`.

| Name | Type |
| --- | --- |
| `sides?` | `3` |

## IDrawableShape

A shape that the user can draw

```ts
interface IDrawableShape {
  draw(config: Partial<Konva.ShapeConfig>): void
  stopDrawing(): void
}
```

## IShape

A shape that can be inserted

| Name | Type |
| --- | --- |
| `insert` | `(config: `[`Konva.ShapeConfig`](https://konvajs.org/api/Konva.Shape.html)`) => void` |
