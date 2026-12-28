# Rotation and Flip classes

Rotate the board with all of its shapes, and flip the board or some shapes.

Guides: [Rotate and flip](https://pikaso.app/docs/rotation.md).

## Rotation

Use it as `editor.rotation`.

Rotates the board with everything on it. It is available as `editor.rotation`

```ts
editor.rotation.transform(30)
```

```ts
editor.rotation.straighten(-30)
```

### Rotation.transform()

```ts
transform(theta: number): void
```

Rotates the board with everything on it. The rotated board keeps its height
and gets another width, so nothing is cut off

- `theta` `number`: The angle in degrees

```ts
editor.rotation.transform(30)
```

### Rotation.straighten()

```ts
straighten(theta: number): void
```

Rotates the background and each shape around its own center. The board keeps
its size

- `theta` `number`: The angle in degrees

```ts
editor.rotation.straighten(30)
```

```ts
editor.rotation.straighten(-50)
```

## Flip

Use it as `editor.flip`.

Flips the board or some of its shapes. It is available as `editor.flip`

Flips everything in the board horizontally:

```ts
editor.flip.horizontal()
```

Flips everything in the board vertically:

```ts
editor.flip.vertical()
```

Flips selected shapes horizontally:

```ts
editor.flip.horizontal(editor.selection.shapes)
```

### Flip.horizontal()

```ts
horizontal(shapes?: ShapeModel[]): void
```

Flips the given shapes horizontally, from left to right

- `shapes` (optional) [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`: List of the [Shapes](https://pikaso.app/api/shape-model.md). It is the whole board by default

### Flip.vertical()

```ts
vertical(shapes?: ShapeModel[]): void
```

Flips the given shapes vertically, from top to bottom

- `shapes` (optional) [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`: List of the [Shapes](https://pikaso.app/api/shape-model.md). It is the whole board by default
