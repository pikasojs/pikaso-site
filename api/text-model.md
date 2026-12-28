# TextModel class

A text on the board: change it, edit it in place and style a part of it.

Guides: [Text](https://pikaso.app/docs/text.md).

Extends [`ShapeModel`](https://pikaso.app/api/shape-model.md)`<`[`Konva.Text`](https://konvajs.org/api/Konva.Text.html)`, `[`TextConfig`](https://pikaso.app/api/text-model.md)`>`.

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `isEditing` | `boolean` | Returns whether the text is being edited or not |
| `textNode` | [`Konva.Text`](https://konvajs.org/api/Konva.Text.html) | Returns the node that has the text, like the one of a [LabelModel](https://pikaso.app/api/label-model.md) |

## Methods

### startEditing()

```ts
startEditing(): void
```

Lets the user edit the text on the board. A double click or a double tap
does the same

```ts
text.startEditing()
```

### stopEditing()

```ts
stopEditing(): void
```

Stops editing and saves the text as one step of the history. An emptied
text is deleted

```ts
text.stopEditing()
```

### update()

```ts
update(attributes: Partial<TextConfig>): void
```

Changes attributes of the shape

- `attributes` `Partial<`[`TextConfig`](https://pikaso.app/api/text-model.md)`>`: The new attributes

### duplicate()

```ts
duplicate(attributes?: Partial<TextConfig>): TextModel
```

Creates a copy of the shape above the other shapes. The copy stays in the
group of the shape

- `attributes` (optional) `Partial<`[`TextConfig`](https://pikaso.app/api/text-model.md)`>`: The attributes of the copy. It is placed 10 pixels away from the shape by default

**Returns** [`TextModel`](https://pikaso.app/api/text-model.md): The new shape

```ts
const copy = shape.duplicate({ x: 200, y: 100 })
```

### toggleStyle()

```ts
toggleStyle(name: TextStyleName, range?: TextRange): void
```

Adds a style to a part of the text, or removes it if the whole part has it.
While the text is edited, the selected part or the next letter gets it

- `name` [`TextStyleName`](https://pikaso.app/api/text-model.md)
- `range` (optional) [`TextRange`](https://pikaso.app/api/text-model.md): The [TextRange](https://pikaso.app/api/text-model.md), the selected part or the whole text by default

```ts
text.toggleStyle('bold', { start: 0, end: 4 })
```

### updateStyle()

```ts
updateStyle(style: TextStyle, range?: TextRange): void
```

Changes the style of a part of the text. While the text is edited, the
selected part or the next letter gets it

- `style` [`TextStyle`](https://pikaso.app/api/text-model.md)
- `range` (optional) [`TextRange`](https://pikaso.app/api/text-model.md): The [TextRange](https://pikaso.app/api/text-model.md), the selected part or the whole text by default

```ts
text.updateStyle({ fill: 'red' }, { start: 0, end: 4 })
```

## Inherited

These come from [`ShapeModel`](https://pikaso.app/api/shape-model.md):

- [`node`](https://pikaso.app/api/shape-model.md)
- [`config`](https://pikaso.app/api/shape-model.md)
- [`isActive`](https://pikaso.app/api/shape-model.md)
- [`isDeleted`](https://pikaso.app/api/shape-model.md)
- [`isVisible`](https://pikaso.app/api/shape-model.md)
- [`isInvisible`](https://pikaso.app/api/shape-model.md)
- [`isSelectable`](https://pikaso.app/api/shape-model.md)
- [`group`](https://pikaso.app/api/shape-model.md)
- [`name`](https://pikaso.app/api/shape-model.md)
- [`filters`](https://pikaso.app/api/shape-model.md)
- [`type`](https://pikaso.app/api/shape-model.md)
- [`hasGroup()`](https://pikaso.app/api/shape-model.md)
- [`flipX()`](https://pikaso.app/api/shape-model.md)
- [`flipY()`](https://pikaso.app/api/shape-model.md)
- [`select()`](https://pikaso.app/api/shape-model.md)
- [`deselect()`](https://pikaso.app/api/shape-model.md)
- [`addFilter()`](https://pikaso.app/api/shape-model.md)
- [`removeFilter()`](https://pikaso.app/api/shape-model.md)
- [`delete()`](https://pikaso.app/api/shape-model.md)
- [`undelete()`](https://pikaso.app/api/shape-model.md)
- [`destroy()`](https://pikaso.app/api/shape-model.md)
- [`bringToFront()`](https://pikaso.app/api/shape-model.md)
- [`sendToBack()`](https://pikaso.app/api/shape-model.md)
- [`bringForward()`](https://pikaso.app/api/shape-model.md)
- [`sendBackward()`](https://pikaso.app/api/shape-model.md)
- [`rotate()`](https://pikaso.app/api/shape-model.md)
- [`x()`](https://pikaso.app/api/shape-model.md)
- [`y()`](https://pikaso.app/api/shape-model.md)
- [`width()`](https://pikaso.app/api/shape-model.md)
- [`height()`](https://pikaso.app/api/shape-model.md)
- [`scale()`](https://pikaso.app/api/shape-model.md)
- [`scaleX()`](https://pikaso.app/api/shape-model.md)
- [`scaleY()`](https://pikaso.app/api/shape-model.md)
- [`show()`](https://pikaso.app/api/shape-model.md)
- [`hide()`](https://pikaso.app/api/shape-model.md)
- [`to()`](https://pikaso.app/api/shape-model.md)

## TextConfig

The attributes of a text

Extends [`Konva.TextConfig`](https://konvajs.org/api/Konva.Text.html).

| Name | Type | Description |
| --- | --- | --- |
| `maxFontSize?` | `number` | Fits the text into its `width` and `height` with the largest font size up to this one. A text that has only a `width` stays on its own lines |
| `minFontSize?` | `number` | The smallest font size of a text with `maxFontSize`. It is half of `maxFontSize` by default |
| `styles?` | [`TextPart`](https://pikaso.app/api/text-model.md)`[]` | The parts of the text that have their own style. A new list replaces the old one, a list is never changed in place |

## TextStyle

The style of some letters of a text

| Name | Type | Description |
| --- | --- | --- |
| `fontStyle?` | `string` | The weight and the slant of the letters, such as `italic bold` |
| `textDecoration?` | `string` | The lines of the letters, `underline`, `line-through`, both or an empty string |
| `fill?` | `string` | The color of the letters |

## TextStyleName

The styles that [LabelModel.toggleStyle](https://pikaso.app/api/label-model.md) adds and removes

```ts
type TextStyleName = 'bold' | 'italic' | 'underline' | 'strikethrough'
```

## TextRange

A part of a text

| Name | Type | Description |
| --- | --- | --- |
| `start` | `number` | The position of the first letter |
| `end` | `number` | The position after the last letter |

## TextPart

A part of a text with its own style. A style that it does not have is the one
of the text

Extends [`TextRange`](https://pikaso.app/api/text-model.md) and [`TextStyle`](https://pikaso.app/api/text-model.md).

## TextSelection

The data of the event `text:select`

| Name | Type | Description |
| --- | --- | --- |
| `range` | [`TextRange`](https://pikaso.app/api/text-model.md) | The selected part, or the position of the cursor if both ends are equal |
| `style` | [`SelectedTextStyle`](https://pikaso.app/api/text-model.md) | The styles that all of the selected letters have. Without a selection, the ones of the next typed letter |

## SelectedTextStyle

The style of the selected letters

Extends `Record<`[`TextStyleName`](https://pikaso.app/api/text-model.md)`, boolean>`.

| Name | Type | Description |
| --- | --- | --- |
| `fill?` | `string` | The color of the letters, if they have the same one |
