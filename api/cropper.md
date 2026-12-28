# Cropper class

Crop the board with a free, fixed or round frame, and see all options of the frame.

Use it as `editor.cropper`. Guides: [Cropping](https://pikaso.app/docs/cropping.md).

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `isActive` | `boolean` | Returns whether the cropper is active or not |

## Methods

### getInstance()

```ts
getInstance():
  | FixedCircularCropper
  | FixedRectangleCropper
  | FlexibleCircularCropper
  | FlexibleRectangleCropper
```

Returns the current crop frame

### start()

```ts
start(cropperOptions?: Partial<CropperOptions>): void
```

Shows the crop frame

- `cropperOptions` (optional) `Partial<`[`CropperOptions`](https://pikaso.app/api/cropper.md)`>`: The [CropperOptions](https://pikaso.app/api/cropper.md). The defaults are in the `cropper` of the settings

### stop()

```ts
stop(): void
```

Hides the crop frame without cropping

### zoom()

```ts
zoom(value: number): false | undefined
```

Zooms the board behind the crop frame. It only works with a `fixed` frame

- `value` `number`: The scale. `1` is the normal size

### setPosition()

```ts
setPosition(point: Point): void
```

Moves the crop frame, or the board behind a `fixed` one

- `point` [`Point`](https://pikaso.app/api/types.md)

### getRect()

```ts
getRect(): (Point & Dimensions) | null
```

Returns the area in the crop frame

**Returns** [`Point`](https://pikaso.app/api/types.md)`  &  `[`Dimensions`](https://pikaso.app/api/types.md)` | null`: The position and the size, or `null` if there is no crop frame

### crop()

```ts
crop(options?: Partial<CropOptions>): Promise<(Point & Dimensions) | null>
```

Crops the board to the area in the frame, or to the given one, and hides
the frame

- `options` (optional) `Partial<`[`CropOptions`](https://pikaso.app/api/cropper.md)`>`

**Returns** `Promise<`[`Point`](https://pikaso.app/api/types.md)`  &  `[`Dimensions`](https://pikaso.app/api/types.md)` | null>`: The cropped area, or `null` if there is none

## CropperOptions

The options of [Cropper.start](https://pikaso.app/api/cropper.md)

```ts
type CropperOptions = RectangleCropperOptions | CircularCropperOptions
```

See [`RectangleCropperOptions`](https://pikaso.app/api/cropper.md), [`CircularCropperOptions`](https://pikaso.app/api/cropper.md).

## BaseCropperOptions

The options of all kinds of crop frames

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `x` | `number` |  | The horizontal position of the frame, or of the center of a circular one. The frame is in the center of the board by default |
| `y` | `number` |  | The vertical position of the frame, or of the center of a circular one |
| `keepRatio` | `boolean` | `true` | Whether the frame keeps its proportions. A circular frame always does |
| `fixed` | `boolean` | `false` | Whether the frame stands still and the user moves the board behind it |
| `marginRatio` | `number` | `1.1` | How much larger than the frame the board is. It is used when the frame has no size |
| `minWidth` | `number` | `100` | The smallest width that the user can give the frame |
| `minHeight` | `number` | `100` | The smallest height that the user can give the frame |
| `overlay.color` | `string` | `'#262626'` | The color of the shade |
| `overlay.opacity` | `number` | `0.5` | The opacity of the shade between `0` and `1` |
| `guides.show` | `boolean` | `true` | Whether the lines are shown |
| `guides.count` | `number` | `3` | The number of lines in each direction |
| `guides.color` | `string` | `'#fff'` | The color of the lines |
| `guides.width` | `number` | `1` | The width of the lines in pixels |
| `guides.dash` | `number[]` | `[15, 10]` | The lengths of the dashes and the gaps |
| `transformer` | `Partial<`[`Konva.TransformerConfig`](https://konvajs.org/api/Konva.Transformer.html)`>` |  | The options of the border and the handles of the frame |

## RectangleCropperOptions

The options of a rectangular crop frame

Extends [`BaseCropperOptions`](https://pikaso.app/api/cropper.md).

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `circular` | `false` | `false` | Whether the frame is circular |
| `width` | `number` |  | The width of the frame at the start |
| `height` | `number` |  | The height of the frame at the start |
| `aspectRatio` | `number` | `1` | The width of the frame divided by its height |

## CircularCropperOptions

The options of a circular crop frame

Extends [`BaseCropperOptions`](https://pikaso.app/api/cropper.md).

| Name | Type | Description |
| --- | --- | --- |
| `circular` | `true` | Whether the frame is circular |
| `radius` | `number` | The radius of the frame at the start |
| `circle.borderStroke?` | `string` | The color of the border |
| `circle.borderDash?` | `number[]` | The lengths of the dashes and the gaps |
| `circle.borderStrokeWidth?` | `number` | The width of the border in pixels |

## CropOptions

The options of [Cropper.crop](https://pikaso.app/api/cropper.md)

```ts
type CropOptions = BaseCropOptions & ExportImageConfig
```

See [`ExportImageConfig`](https://pikaso.app/api/export.md).
