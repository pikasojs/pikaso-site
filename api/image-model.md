# ImageModel class

A photo on the board: replace it, crop it, or let the user crop it.

Guides: [Images](https://pikaso.app/docs/images.md), [Cropping](https://pikaso.app/docs/cropping.md).

Extends [`ShapeModel`](https://pikaso.app/api/shape-model.md)`<`[`Konva.Image`](https://konvajs.org/api/Konva.Image.html)`, `[`Konva.ImageConfig`](https://konvajs.org/api/Konva.Image.html)`>`.

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `isCropping` | `boolean` | Returns whether the image is being cropped with the transformer or not |

## Methods

### setImage()

```ts
setImage(source: string | Konva.Image | File): Promise<void>
```

Replaces the image and keeps its frame, rotation, corners and filters. The
new image covers the frame from the center, so it is not stretched

It is ignored when another image is set, or the shape is destroyed, before
it is loaded

- `source` `string | `[`Konva.Image`](https://konvajs.org/api/Konva.Image.html)` | File`: The image File, url or node

```ts
await image.setImage('<IMAGE_URL>')
```

### crop()

```ts
crop(rect: Point & Dimensions): void
```

Shows only the given area of the image and keeps it in its place. The
original image is kept, so a larger area brings back the hidden parts

- `rect` [`Point`](https://pikaso.app/api/types.md)`  &  `[`Dimensions`](https://pikaso.app/api/types.md): The area in the coordinates of the image, before its scale and rotation

```ts
image.crop({ x: 20, y: 20, width: 200, height: 100 })
```

### startCropping()

```ts
startCropping(): void
```

Shows the whole image and lets the user crop it with the handles of the
transformer. It stops when the image is deselected

```ts
image.node.on('dblclick', () => image.startCropping())
```

### stopCropping()

```ts
stopCropping(): void
```

Stops cropping with the transformer

```ts
image.stopCropping()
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
