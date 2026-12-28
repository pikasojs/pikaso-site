# Events

Your toolbar, your panels and your autosave follow the board with events. They come from what people do and from what your code does.

```ts
const stop = editor.on('selection:change', ({ shapes }) => {
  console.log(shapes.length)
})

stop()
```

`on()` takes one name, a list of names, or `*` for all events. It returns a function that stops listening. The listeners stay after `load()` and `reset()`.

## Which one do I need

| To                                | Listen to                                                              |
| --------------------------------- | ---------------------------------------------------------------------- |
| Save the design                   | [`history:create`, `history:undo`, `history:redo`](#know-when-to-save) |
| Turn undo buttons on and off      | [all four `history` events](https://pikaso.app/docs/undo.md)         |
| Show a panel for the selection    | [`selection:change`](https://pikaso.app/docs/selection.md)  |
| Show the position during a drag   | `selection:dragmove`                                                   |
| Show the size during a resize     | `selection:transform`                                                  |
| Mark the button of a drawing tool | [`board:change-active-drawing`](https://pikaso.app/docs/drawing.md)  |
| Mark a Bold button                | [`text:select`](https://pikaso.app/docs/text.md)                    |
| Show the zoom                     | [`board:zoom`](https://pikaso.app/docs/zoom.md)                   |

There is no event for a change of one option, such as the color of a shape. It is a step of the history, so `history:create` tells you.

## Know when to save

Every change of the design is a step of the history, so three events are enough. Wait a moment, so that a series of changes is saved once:

```ts
let timer: ReturnType<typeof setTimeout>

const save = () => {
  localStorage.setItem('design', JSON.stringify(editor.export.toJson()))
}

editor.on(['history:create', 'history:undo', 'history:redo'], () => {
  clearTimeout(timer)
  timer = setTimeout(save, 500)
})
```

## Types

TypeScript knows what each event brings. With `*`, check the name first:

```ts
editor.on('*', event => {
  if (event.name === 'group:create') {
    console.log(event.data.groupName)
  }
})
```

This is also the quickest way to see what happens: log `event.name` and use the board.

A listener that is written on its own gets its type from `ListenerCallback`:

```ts
import type { ListenerCallback } from 'pikaso'

const onZoom: ListenerCallback<'board:zoom'> = ({ data }) => {
  console.log(data.scale)
}

editor.on('board:zoom', onZoom)
```

## Good to know

- `shape:create` comes when a shape is there, and for a [drawn](https://pikaso.app/docs/drawing.md) one that is when the pointer starts to move.
- The events of a drag and a resize come many times a second. Keep their listeners short.
- A drag with the mouse sends both `shape:dragmove` and `selection:dragmove`.
- For a click on one shape, listen to [its node](https://pikaso.app/docs/shapes.md).

## All events

### Board

| Event                                       | Brings                                       |
| ------------------------------------------- | -------------------------------------------- |
| `board:zoom`                                | `data`: `scale`, `x`, `y`                    |
| `board:rescale`                             | `data`: `transform`                          |
| `board:change-active-drawing`               | `data`: `type`, or `null` when drawing stops |
| `crop`                                      | `data`: `rect`, `options`                    |
| `rotation:transform`, `rotation:straighten` |                                              |

### Shapes

These bring the `shapes`.

| Event                                                             | Also brings          |
| ----------------------------------------------------------------- | -------------------- |
| `shape:create`, `shape:delete`, `shape:undelete`, `shape:destroy` |                      |
| `shape:dragstart`, `shape:dragmove`, `shape:dragend`              |                      |
| `shape:rotate`, `flip:x`, `flip:y`                                |                      |
| `shape:selectable`                                                | `data`: `selectable` |
| `filter:add`, `filter:remove`                                     | `data`: `filters`    |

### Selection

These bring the `shapes`.

| Event                                                                       | Also brings             |
| --------------------------------------------------------------------------- | ----------------------- |
| `selection:change`, `selection:delete`                                      |                         |
| `selection:move`                                                            | `data`: `axis`, `value` |
| `selection:dragstart`, `selection:dragmove`, `selection:dragend`            |                         |
| `selection:transformstart`, `selection:transform`, `selection:transformend` |                         |

### Text

These bring the `shapes`.

| Event                                   | Also brings              |
| --------------------------------------- | ------------------------ |
| `text:editstart`, `text:editend`        |                          |
| `text:select`                           | `data`: `range`, `style` |
| `text:update-text`, `label:update-text` | `data`: `text`           |

### Groups

| Event                                                                              | Brings                            |
| ---------------------------------------------------------------------------------- | --------------------------------- |
| `group:create`, `group:delete`, `group:undelete`, `group:destroy`, `group:ungroup` | `data`: `groupName`               |
| `group:attach`, `group:detach`                                                     | `shapes`, and `data`: `groupName` |

### History

| Event                                                             | Brings                                                    |
| ----------------------------------------------------------------- | --------------------------------------------------------- |
| `history:create`, `history:undo`, `history:redo`, `history:reset` | `data`: `step`, `total`, `canUndo`, `canRedo`, `canReset` |
