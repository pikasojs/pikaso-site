# History class

Undo, redo, jump to a step, and record your own changes as steps.

Use it as `editor.history`. Guides: [Undo and redo](https://pikaso.app/docs/undo.md).

## Methods

### getStep()

```ts
getStep(): number
```

Returns the current step

### getList()

```ts
getList(): HistoryStep[]
```

Returns the list of steps

**Returns** [`HistoryStep`](https://pikaso.app/api/history.md)`[]`

### getState()

```ts
getState(): HistoryStep | undefined
```

Returns the current step with its states

**Returns** [`HistoryStep`](https://pikaso.app/api/history.md)` | undefined`

### create()

```ts
create<T>(node: HistoryNode | HistoryNode[], action: () => T): T
```

Runs an action and records what it changes as one step

Actions that run inside another action join its step

- `node` [`HistoryNode`](https://pikaso.app/api/history.md)`  |  `[`HistoryNode`](https://pikaso.app/api/history.md)`[]`: The node or nodes that the action changes
- `action` `() => T`: The function that changes the nodes

**Returns** `T`: The value that the action returns

```ts
editor.history.create(shape.node, () => shape.node.x(100))
```

### begin()

```ts
begin(node: HistoryNode | HistoryNode[]): void
```

Opens an action that ends later, like dragging a shape.
Undo and redo are ignored until [History.end](https://pikaso.app/api/history.md) is called

- `node` [`HistoryNode`](https://pikaso.app/api/history.md)`  |  `[`HistoryNode`](https://pikaso.app/api/history.md)`[]`: The node or nodes that the action changes

### end()

```ts
end(): void
```

Closes the action that is opened by [History.begin](https://pikaso.app/api/history.md) and records it

### animate()

```ts
animate<T extends Konva.Shape | Konva.Group>(
  nodes: T[],
  getAnimation: (node: T) => HistoryAnimation
): Promise<void>
```

Animates the nodes and records the animation as one step

An animation that is still running finishes at once when another action
starts

- `nodes` `T[]`: The list of nodes
- `getAnimation` `(node: T) => `[`HistoryAnimation`](https://pikaso.app/api/history.md): Returns the target attributes of the given node

**Returns** `Promise<void>`: A promise that resolves when the animation finishes

### undo()

```ts
undo(): void
```

Reverses the last action

### redo()

```ts
redo(): void
```

Reverses the last [History.undo](https://pikaso.app/api/history.md)

### jump()

```ts
jump(to: number): void
```

Jumps to a specific step

- `to` `number`: The step number to jump in. `-1` is the initial state

### remove()

```ts
remove(node: HistoryNode | HistoryNode[]): void
```

Removes the given nodes and their children from all steps

It has to be called before destroying a node

- `node` [`HistoryNode`](https://pikaso.app/api/history.md)`  |  `[`HistoryNode`](https://pikaso.app/api/history.md)`[]`: The node or nodes

### clear()

```ts
clear(): void
```

Removes all steps without changing the board

### destroy()

```ts
destroy(): void
```

Removes all steps and stops listening to the keyboard

## HistoryStep

A step of the history

| Name | Type | Description |
| --- | --- | --- |
| `states` | [`HistoryState`](https://pikaso.app/api/history.md)`[]` | The changed nodes |

## HistoryState

A node that a step changes

| Name | Type |
| --- | --- |
| `node` | [`HistoryNode`](https://pikaso.app/api/history.md) |
| `before` | [`HistorySnapshot`](https://pikaso.app/api/history.md) |
| `after` | [`HistorySnapshot`](https://pikaso.app/api/history.md) |

## HistorySnapshot

What a step keeps of a node, before or after its change

| Name | Type | Description |
| --- | --- | --- |
| `attributes` | [`UnknownObject`](https://pikaso.app/api/types.md) | The attributes that the step changes |
| `parent` | [`Nullable`](https://pikaso.app/api/types.md)`<`[`Konva.Container`](https://konvajs.org/api/Konva.Container.html)`>` | The group or the layer of the node |
| `previous` | [`Nullable`](https://pikaso.app/api/types.md)`<`[`Konva.Node`](https://konvajs.org/api/Konva.Node.html)`>` | The node right below it |
| `index` | `number` | The position among the nodes of the parent |

## HistoryNode

A node that a step can change

```ts
type HistoryNode = Konva.Stage | Konva.Layer | Konva.Shape | Konva.Group
```

## HistoryAnimation

The attributes and the options of an animation, such as `duration`

```ts
type HistoryAnimation = Omit<Konva.TweenConfig, 'node'>
```
