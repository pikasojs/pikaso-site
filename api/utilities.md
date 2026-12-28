# Utility functions

Functions for points, angles, images and text that you can use in your own shapes and tools.

Guides: [Utilities](https://pikaso.app/docs/utilities.md).

## createImageFromUrl()

```ts
createImageFromUrl(
  url: string,
  crossOrigin?: Nullable<string>
): Promise<Konva.Image>
```

Loads an image and creates its node. It rejects if the image cannot be loaded

- `url` `string`: The image url
- `crossOrigin` (optional) [`Nullable`](https://pikaso.app/api/types.md)`<string>`: The cross origin mode of the request. Default: `'anonymous'`

**Returns** `Promise<`[`Konva.Image`](https://konvajs.org/api/Konva.Image.html)`>`: The image node

## imageToDataUrl()

```ts
imageToDataUrl(file: File): Promise<string>
```

Converts a file to a data url

- `file` `File`: The file of the image

**Returns** `Promise<string>`: The data url

## getPointsDistance()

```ts
getPointsDistance(p1: Point, p2: Point): number
```

Returns the distance between two points

- `p1` [`Point`](https://pikaso.app/api/types.md): The first [Point](https://pikaso.app/api/types.md)
- `p2` [`Point`](https://pikaso.app/api/types.md): The second [Point](https://pikaso.app/api/types.md)

## getRotatedPoint()

```ts
getRotatedPoint(point: Point, angle: number): { x: number; y: number }
```

Rotates a point around the position `0, 0`

- `point` [`Point`](https://pikaso.app/api/types.md)
- `angle` `number`: The angle in radians

**Returns** `{ x: number; y: number }`: The rotated point

See https://en.wikipedia.org/wiki/Rotation_matrix

## getRotateCenterPoint()

```ts
getRotateCenterPoint(point: Point, radian: number): { x: number; y: number }
```

Rotates a point around the position `0, 0`. It is the same as
[getRotatedPoint](https://pikaso.app/api/utilities.md)

- `point` [`Point`](https://pikaso.app/api/types.md)
- `radian` `number`: The angle in radians

**Returns** `{ x: number; y: number }`: The rotated point

## rotateAroundCenter()

```ts
rotateAroundCenter(
  node: Konva.Shape | Konva.Stage | Konva.Layer | Konva.Group,
  theta: number
): void
```

Rotates a node around its center

- `node` [`Konva.Shape`](https://konvajs.org/api/Konva.Shape.html)`  |  `[`Konva.Stage`](https://konvajs.org/api/Konva.Stage.html)`  |  `[`Konva.Layer`](https://konvajs.org/api/Konva.Layer.html)`  |  `[`Konva.Group`](https://konvajs.org/api/Konva.Group.html): The node
- `theta` `number`: The angle in degrees

## convertDegreeToRadian()

```ts
convertDegreeToRadian(degree: number): number
```

Converts degrees to radians

- `degree` `number`: The angle in degrees

**Returns** `number`: The angle in radians

## convertHtmlToText()

```ts
convertHtmlToText(html?: string): string
```

Converts html code to plain text. A block and a `<br>` start a new line

- `html` (optional) `string`: The html code

**Returns** `string`: The plain text

## mergeSettings()

```ts
mergeSettings(settings: Settings): Settings
```

Merges the settings of the user into the default settings

- `settings` [`Settings`](https://pikaso.app/api/settings.md): The user settings

**Returns** [`Settings`](https://pikaso.app/api/settings.md): The merged settings

## omit()

```ts
omit(object: object, keys: string[]): UnknownObject
```

Copies an object without the given keys

- `object` `object`: The object
- `keys` `string[]`: The array of the keys

**Returns** [`UnknownObject`](https://pikaso.app/api/types.md): The new object

## NODE_DELETED_ATTRIBUTE

The attribute of a deleted node

```ts
const NODE_DELETED_ATTRIBUTE: '__deleted__'
```

## NODE_FILTERS_ATTRIBUTE

The attribute with the list of the [Filters](https://pikaso.app/api/filter.md) of a node

```ts
const NODE_FILTERS_ATTRIBUTE: '__filters__'
```

## NODE_OVERLAY_ATTRIBUTE

The attribute of a node that is not a part of the design, such as a guide
line. It is not exported

```ts
const NODE_OVERLAY_ATTRIBUTE: '__overlay__'
```
