# Background class

The photo behind the shapes and the color on top of it.

Use it as `editor.board.background`. Guides: [Board and background](https://pikaso.app/docs/board.md).

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `image` | [`ImageModel`](https://pikaso.app/api/image-model.md) | Represents the background [image](https://pikaso.app/api/image-model.md) |
| `overlay` | [`RectModel`](https://pikaso.app/api/shape-model.md) | Represents the background [overlay](https://pikaso.app/api/shape-model.md) |
| `nodes` | `(`[`Konva.Image`](https://konvajs.org/api/Konva.Image.html)`  \|  `[`Konva.Rect`](https://konvajs.org/api/Konva.Rect.html)`)[]` | Returns the nodes of the image and the overlay |

## Methods

### getPosition()

```ts
getPosition(): { x: number; y: number }
```

Returns the position of the background

### setImageFromFile()

```ts
setImageFromFile(
  file: File,
  options?: Partial<BackgroundOptions>
): Promise<void>
```

Loads the background image from the given file

- `file` `File`: The image file
- `options` (optional) `Partial<`[`BackgroundOptions`](https://pikaso.app/api/background.md)`>`: The background options

### setImageFromUrl()

```ts
setImageFromUrl(
  url: string,
  options?: Partial<BackgroundOptions>
): Promise<void>
```

Loads the background image from the given url

- `url` `string`: The image url
- `options` (optional) `Partial<`[`BackgroundOptions`](https://pikaso.app/api/background.md)`>`: The background options

### fill()

```ts
fill(color: string): void
```

Changes the color of the overlay, which is above the image

- `color` `string`: The CSS color

## BackgroundOptions

The options of a background image

| Name | Type | Description |
| --- | --- | --- |
| `size` | `'auto' \| 'resize' \| 'cover' \| 'contain' \| 'stretch'` | How the image fits the board. `resize` is the default and gives the board the size of the image. `cover` fills the board, `contain` shows the whole image, `stretch` ignores its proportions and `auto` keeps its size |
| `x` | `number` | The horizontal position of the image |
| `y` | `number` | The vertical position of the image |
