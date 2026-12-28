# Groups

The shapes of a group move, resize and rotate as one. Use it for things that belong together, such as a price tag or a card with a photo and a name.

Double-click the card to open the group and edit one part of it. A click outside closes it again.

```ts
const { shapes, board } = editor

const card = shapes.rect.insert({
  x: 60,
  y: 40,
  width: 460,
  height: 180,
  cornerRadius: 18,
  fill: '#fff3dc'
})
const photo = await shapes.image.insert('/images/pizza.webp', {
  x: 80,
  y: 60,
  width: 140,
  height: 140,
  cornerRadius: 70,
  crop: { x: 73, y: 72, width: 815, height: 815 }
})
const title = shapes.text.insert({
  text: 'Whole pizza\n€12',
  x: 244,
  y: 88,
  fontSize: 40,
  fontFamily: 'Gabarito',
  fontStyle: '800',
  fill: '#2a033a'
})

const group = board.groups.attach([card, photo, title], 'pizza')

group.container.select()
```

## Make a group

Each group has a name. `attach()` makes the group if it doesn't exist yet, and otherwise adds the shapes to it:

```ts
const card = editor.shapes.rect.insert({ width: 300, height: 120 })
const title = editor.shapes.text.insert({ text: 'Pizza', fontSize: 40 })

const { container, children } = editor.board.groups.attach(
  [card, title],
  'pizza'
)

editor.selection.multi([container])
```

`container` is the group itself. It is a shape like any other, so it takes `select()`, `update()`, `duplicate()`, `rotate()`, `addFilter()` and `delete()`. `children` are the shapes in it.

|                               |                                                    |
| ----------------------------- | -------------------------------------------------- |
| `groups.attach(shapes, name)` | Adds shapes to a group                             |
| `groups.detach(shapes, name)` | Takes shapes out of a group. An empty group stays  |
| `groups.ungroup(name)`        | Splits the group. The shapes stay where they are   |
| `groups.delete(name)`         | Deletes the group with its shapes                  |
| `groups.find(name)`           | Returns the group, or `undefined`                  |
| `groups.list`                 | All groups. The name is in `container.node.name()` |

They are in `editor.board.groups`, and each one can be undone.

A shape is in one group at most. `attach()` takes it out of the group that it was in.

## Group and ungroup buttons

People select a few shapes and press a button. Give each group a name of its own, or the shapes join an older group:

```ts
editor.selection.group(crypto.randomUUID())
```

The new group is selected afterwards.

To split the groups that are selected:

```ts
editor.selection.list
  .filter(shape => shape.type === 'group')
  .forEach(shape => editor.board.groups.ungroup(shape.node.name()))
```

## Edit one part

People double-click a group to open it. Then a click selects one part, which can be moved, resized or deleted, and a double click on a text edits it. A click outside closes the group.

Your code doesn't have to open it. Shapes in a group have their `id`, so change them directly:

```ts
editor.board.find('price')?.update({ fill: '#ff6545' })
```

The `x` and `y` of a shape in a group count from the origin of the group. As long as nobody has moved the group, that is the corner of the board. For the place on the board, use `shape.node.getClientRect()`.

## Keep a part in its place

A shape that can't be selected also stays in its place when the group is open. Use it for the box behind a card:

```ts
shape.isSelectable = false
```

On the `container`, it locks the whole group.

## Clip a group

A group can hide everything outside of a frame:

```ts
const { container } = editor.board.groups.attach([image], 'frame')

container.update({ clip: { x: 50, y: 50, width: 300, height: 200 } })
```

The exported image and the [JSON](https://pikaso.app/docs/json.md) have the same clip. The selection still surrounds the whole group, with the hidden parts. To cut a single photo, [crop it](https://pikaso.app/docs/images.md) instead.

## Good to know

- `duplicate()` copies the shapes too, and gives the copy a new name.
- A group with a [filter](https://pikaso.app/docs/filters.md) is drawn as one picture. The filter belongs to the group, so `ungroup()` removes it.
- [Templates](https://pikaso.app/docs/templates.md) fill texts and photos in groups by their `id`, like all others.
- The [size tag](https://pikaso.app/docs/size-tag.md) and the [snapping](https://pikaso.app/docs/snapping.md) see a group as one shape.
