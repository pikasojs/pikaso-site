# Groups class

Put shapes into a group, take them out, find groups by name, and split or delete them.

Use it as `editor.board.groups`. Guides: [Groups](https://pikaso.app/docs/groups.md).

Extends [`GroupsManager`](https://pikaso.app/api/groups.md).

## Methods

### create()

```ts
create(groupName: string, config?: Konva.ContainerConfig): Group
```

Creates a new group

- `groupName` `string`: The group name
- `config` (optional) [`Konva.ContainerConfig`](https://konvajs.org/api/Konva.Container.html): The group configurations

**Returns** [`Group`](https://pikaso.app/api/groups.md): The created [Group](https://pikaso.app/api/groups.md)

### find()

```ts
find(groupName: string): Group | undefined
```

Returns the group with the given name, or `undefined` if there is none

- `groupName` `string`: The name of the group

**Returns** [`Group`](https://pikaso.app/api/groups.md)` | undefined`: The found [Group](https://pikaso.app/api/groups.md)

### findOrCreate()

```ts
findOrCreate(groupName: string, config?: Konva.ContainerConfig): Group
```

Returns the group with the given name, and creates it if there is none

- `groupName` `string`: The group name
- `config` (optional) [`Konva.ContainerConfig`](https://konvajs.org/api/Konva.Container.html): The group configurations

**Returns** [`Group`](https://pikaso.app/api/groups.md)

### delete()

```ts
delete(groupName: string): void
```

Deletes a group with the given name. Undoing this action is possible

- `groupName` `string`: The group name

### undelete()

```ts
undelete(groupName: string): void
```

Restores a deleted group with the given name

- `groupName` `string`: The group name

### destroy()

```ts
destroy(groupName: string): void
```

Destroys a group. Undoing this action is impossible

- `groupName` `string`: The group name

### ungroup()

```ts
ungroup(groupName: string): void
```

Splits the shapes of the given group and removes the group. The filters of the group are removed with it

- `groupName` `string`: The group name

### attach()

```ts
attach(shapes: ShapeModel[], groupName: string): Group
```

Adds the given shapes to a group. The group is created if there is none with this name

- `shapes` [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`
- `groupName` `string`: The group name

**Returns** [`Group`](https://pikaso.app/api/groups.md): The created [Group](https://pikaso.app/api/groups.md)

### detach()

```ts
detach(shapes: ShapeModel[], groupName: string): void
```

Removes the given shapes from a group. An empty group is not deleted

- `shapes` [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`
- `groupName` `string`: The group name

## Inherited

These come from [`GroupsManager`](https://pikaso.app/api/groups.md):

- [`list`](https://pikaso.app/api/groups.md)

## GroupsManager

Keeps the groups of the board. [Groups](https://pikaso.app/api/groups.md) has the methods to work with them

| Name | Type | Description |
| --- | --- | --- |
| `list` | [`Group`](https://pikaso.app/api/groups.md)`[]` | Returns the list of the groups |

### new GroupsManager()

```ts
new GroupsManager(board: Board)
```

Creates the groups manager

- `board` [`Board`](https://pikaso.app/api/board.md)

## GroupModel

A group, which behaves like one shape

Extends [`ShapeModel`](https://pikaso.app/api/shape-model.md)`<`[`Konva.Group`](https://konvajs.org/api/Konva.Group.html)`, `[`Konva.ContainerConfig`](https://konvajs.org/api/Konva.Container.html)`>`.

### GroupModel.duplicate()

```ts
duplicate(attributes?: Partial<Konva.ContainerConfig>): this
```

Creates a copy of the group with its shapes

- `attributes` (optional) `Partial<`[`Konva.ContainerConfig`](https://konvajs.org/api/Konva.Container.html)`>`: The attributes of the copy. Its name is the name of the group followed by `copy` by default

**Returns** `this`: The new container of the group

### new GroupModel()

```ts
new GroupModel(board: Board, node: Konva.Group, config?: ShapeConfig)
```

Creates a new shape

- `board` [`Board`](https://pikaso.app/api/board.md)
- `node` [`Konva.Group`](https://konvajs.org/api/Konva.Group.html): The Konva node
- `config` (optional) [`ShapeConfig`](https://pikaso.app/api/shape-model.md)

## Group

A group with its shapes

| Name | Type | Description |
| --- | --- | --- |
| `container` | [`GroupModel`](https://pikaso.app/api/groups.md) | The shape that stands for the whole group |
| `children` | [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]` | The shapes in the group |
