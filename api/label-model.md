# LabelModel class

A text with a box behind it: change both, edit the text in place and style a part of it.

Guides: [Labels](https://pikaso.app/docs/labels.md).

Extends [`ShapeModel`](https://pikaso.app/api/shape-model.md)`<`[`Konva.Label`](https://konvajs.org/api/Konva.Label.html)`, `[`Konva.LabelConfig`](https://konvajs.org/api/Konva.Label.html)`>`.

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `config` | [`LabelConfig`](https://pikaso.app/api/label-model.md) | Represents the [options](https://pikaso.app/api/label-model.md) of the label |
| `isEditing` | `boolean` | Returns whether the text is being edited or not |
| `textNode` | [`Konva.Text`](https://konvajs.org/api/Konva.Text.html) | Returns the text node of the label |
| `tagNode` | [`Konva.Tag`](https://konvajs.org/api/Konva.Tag.html) | Returns the node of the background of the label |

## Methods

### startEditing()

```ts
startEditing(): void
```

Lets the user edit the text on the board. A double click or a double tap
does the same

```ts
label.startEditing()
```

### stopEditing()

```ts
stopEditing(): void
```

Stops editing and saves the text as one step of the history. An emptied
label is deleted

```ts
label.stopEditing()
```

### updateTag()

```ts
updateTag(attributes: Partial<Konva.TagConfig>): void
```

Changes attributes of the background of the label

- `attributes` `Partial<`[`Konva.TagConfig`](https://konvajs.org/api/Konva.Tag.html)`>`: The new attributes

### updateText()

```ts
updateText(attributes: Partial<TextConfig>): void
```

Changes attributes of the text of the label

- `attributes` `Partial<`[`TextConfig`](https://pikaso.app/api/text-model.md)`>`: The new attributes

### toggleStyle()

```ts
toggleStyle(name: TextStyleName, range?: TextRange): void
```

Adds a style to a part of the text, or removes it if the whole part has it.
While the text is edited, the selected part or the next letter gets it

- `name` [`TextStyleName`](https://pikaso.app/api/text-model.md)
- `range` (optional) [`TextRange`](https://pikaso.app/api/text-model.md): The [TextRange](https://pikaso.app/api/text-model.md), the selected part or the whole text by default

```ts
label.toggleStyle('bold', { start: 0, end: 4 })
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
label.updateStyle({ fill: 'red' }, { start: 0, end: 4 })
```

## Inherited

These come from [`ShapeModel`](https://pikaso.app/api/shape-model.md):

- [`node`](https://pikaso.app/api/shape-model.md)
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
- [`duplicate()`](https://pikaso.app/api/shape-model.md)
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
- [`update()`](https://pikaso.app/api/shape-model.md)
- [`to()`](https://pikaso.app/api/shape-model.md)

## LabelConfig

The options of a text or a label on the board

Extends [`ShapeConfig`](https://pikaso.app/api/shape-model.md).

| Name | Type | Description |
| --- | --- | --- |
| `keepScale?` | `boolean` | Whether the letters keep their shape while the text is resized. If it is `false`, the handles stretch the text like a picture |
