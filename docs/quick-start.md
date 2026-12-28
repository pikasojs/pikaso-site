# Quick start

This page builds a small poster editor: a board, a toolbar, undo, saving and a download. It uses no framework, so you can see what belongs to Pikaso and what is yours. [Install Pikaso](https://pikaso.app/docs/installation.md) first.

## 1. Make room for the board

The board takes the size of its container, so the container needs a width and a height.

```html
<div id="toolbar">
  <button id="add-text">Add a text</button>
  <button id="delete">Delete</button>
  <button id="undo" disabled>Undo</button>
  <button id="redo" disabled>Redo</button>
  <button id="download">Download</button>
</div>

<div id="board" style="width: 720px; height: 440px"></div>
```

## 2. Create the editor

```ts
import Pikaso from 'pikaso'

const editor = new Pikaso({
  container: document.getElementById('board') as HTMLDivElement
})
```

The keyboard already works: the arrow keys move a selected shape, Backspace deletes it, and Ctrl+Z or Cmd+Z undoes. See [all keys](https://pikaso.app/docs/selection.md).

## 3. Put something on it

```ts
editor.board.background.fill('#e8341c')

await editor.shapes.image.insert('/images/pizza.webp', {
  x: 370,
  y: 60,
  width: 320,
  height: 320,
  cornerRadius: 160,
  crop: { x: 73, y: 72, width: 815, height: 815 }
})

const title = editor.shapes.text.insert({
  id: 'title',
  text: '2 for 1\nTuesday',
  x: 40,
  y: 40,
  fontSize: 80,
  lineHeight: 0.95,
  fontFamily: 'Gabarito',
  fontStyle: '800',
  fill: '#fff3dc'
})

title.select()
```

Drag the pizza, turn it, or double-click the text and type.

`editor.shapes` has every kind of [shape](https://pikaso.app/docs/shapes.md), and `insert()` returns the new one. An image has to load first, so its `insert()` returns a promise.

## 4. Connect the toolbar

Your buttons call the editor. This is all that the first two need:

```ts
const getButton = (id: string) =>
  document.getElementById(id) as HTMLButtonElement

getButton('add-text').addEventListener('click', () => {
  const text = editor.shapes.text.insert({
    text: 'New text',
    x: 60,
    y: 60,
    fontSize: 48
  })

  editor.selection.multi([text])
})

getButton('delete').addEventListener('click', () => {
  editor.selection.delete()
})
```

The editor tells your page what happens with [events](https://pikaso.app/docs/events.md). Here they turn the undo buttons on and off:

```ts
const undo = document.getElementById('undo') as HTMLButtonElement
const redo = document.getElementById('redo') as HTMLButtonElement

undo.addEventListener('click', () => editor.undo())
redo.addEventListener('click', () => editor.redo())

editor.on(
  ['history:create', 'history:undo', 'history:redo', 'history:reset'],
  ({ data }) => {
    undo.disabled = !data.canUndo
    redo.disabled = !data.canRedo
  }
)
```

## 5. Save and open it

The design is a plain object. This keeps it in the browser, after every change:

```ts
editor.on(['history:create', 'history:undo', 'history:redo'], () => {
  localStorage.setItem('design', JSON.stringify(editor.export.toJson()))
})
```

And this opens it when the page loads again:

```ts
const design = localStorage.getItem('design')

if (design) {
  await editor.load(design)
}
```

To store it on your server, see [save and load](https://pikaso.app/docs/json.md).

## 6. Download the image

```ts
const download = document.getElementById('download') as HTMLButtonElement

download.addEventListener('click', () => {
  const link = document.createElement('a')

  link.download = 'poster.png'
  link.href = editor.export.toImage({ pixelRatio: 2 })
  link.click()
})
```

`pixelRatio: 2` makes the image twice as large as the board, here 1440 by 880 pixels. See [export images](https://pikaso.app/docs/export.md).

## 7. Clean up

When the editor leaves the page, destroy it. That removes the canvas and all of its listeners.

```ts
editor.destroy()
```

## Next

- Use it in [React, Vue or Svelte](https://pikaso.app/docs/frameworks.md).
- Change the colors of the handles, the keys or the size of the board in the [settings](https://pikaso.app/docs/settings.md).
- Make one design and fill it with data, with [templates](https://pikaso.app/docs/templates.md).
