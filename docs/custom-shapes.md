# Custom shapes

Write your own shape when the built-in ones can't do it: it needs a drawing of its own, its own methods, or a tool that people draw it with. If you only need one SVG path, `editor.shapes.svg.insert({ data })` is enough.

A shape has two classes: a model, which is the shape on the board, and a drawer, which makes it. This is a heart.

## 1. The model

```ts
// file: heart-model.ts
import { ShapeModel } from 'pikaso'

import type { Konva } from 'pikaso'

export class HeartModel extends ShapeModel<Konva.Path, Konva.PathConfig> {
  public get type() {
    return 'heart'
  }
}
```

The `type` is saved with the design. It has to be the name that you register the shape with in step 3.

## 2. The drawer

```ts
// file: heart-drawer.ts
import { getPointsDistance, Konva, ShapeDrawer } from 'pikaso'

import { HeartModel } from './heart-model'

import type { Board } from 'pikaso'

const HEART =
  'M12 21.6C6 16 1 11.3 1 7.2 1 3.4 4 2 6.3 2 7.6 2 10.4 2.5 12 6.5 13.6 2.5 16.5 2 17.7 2 20.3 2 23 3.6 23 7.2 23 11.3 18 15.8 12 21.6z'

export class HeartDrawer extends ShapeDrawer<
  Konva.Path,
  Partial<Konva.PathConfig>
> {
  public node: Konva.Path | null = null

  constructor(board: Board) {
    super(board, 'Heart')
  }

  protected createShape(config: Partial<Konva.PathConfig>) {
    this.node = new Konva.Path({ fill: '#ff6545', ...config, data: HEART })

    return new HeartModel(this.board, this.node)
  }

  // the next two are only needed to draw it with the mouse
  protected createDrawnShape() {
    this.createShape({ ...this.startPoint, scale: { x: 0, y: 0 } })
  }

  protected onDrawing(event: Konva.KonvaEventObject<MouseEvent>) {
    super.onDrawing(event)

    if (!this.node) {
      return
    }

    const point = this.board.getPointerPosition()
    const scale = getPointsDistance(point, this.startPoint) / 24

    this.node.scale({ x: scale, y: scale })
  }
}
```

## 3. Register it

```ts
import Pikaso from 'pikaso'

import { HeartDrawer } from './heart-drawer'

import type { BaseShapes } from 'pikaso'

interface Shapes extends BaseShapes {
  heart: HeartDrawer
}

const editor = new Pikaso<Shapes>(
  { container: document.getElementById('board') as HTMLDivElement },
  board => ({ heart: new HeartDrawer(board) })
)

editor.shapes.heart.insert({ x: 100, y: 100, scale: { x: 6, y: 6 } })
```

The heart can be selected, resized, saved, loaded and undone like any other shape. Without the last two methods of the drawer, it can still be inserted, but not drawn. With them, this lets people draw it:

```js
editor.shapes.heart.draw({})
```

## Its own methods

Add them to the model. Change the shape with `this.update()`, so each call is a step of the [history](https://pikaso.app/docs/undo.md):

```ts
import { ShapeModel } from 'pikaso'

import type { Konva } from 'pikaso'

export class HeartModel extends ShapeModel<Konva.Path, Konva.PathConfig> {
  public get type() {
    return 'heart'
  }

  public breakUp() {
    this.update({ fill: '#8a8494', dash: [2, 1], stroke: '#2a033a' })
  }
}
```

## Good to know

- **Register it everywhere.** A page or a [server](https://pikaso.app/docs/node.md) that loads a design with a heart needs the same registration, or the design can't be loaded.
- **Only the options of the node are saved.** A field of your class is gone after loading. Keep such a value on the node, with `this.update({ mood: 'happy' })` and `this.node.getAttr('mood')`.
- **Any Konva shape works.** For a drawing that no SVG path can describe, use a [`Konva.Shape`](https://konvajs.org/api/Konva.Shape.html) with a `sceneFunc`. Take `Konva` from `pikaso`, so both use the same copy.
