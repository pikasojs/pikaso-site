# Introduction

Pikaso puts a design editor in your app. Your users get a board where they can move, resize, rotate, crop and edit things. You get a small API to add those things, save them and turn them into images.

This is a real board. Drag the pizza, or double-click the title and type.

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

## What Pikaso does

- **Things on the board**: [shapes](https://pikaso.app/docs/shapes.md), [text](https://pikaso.app/docs/text.md) and [labels](https://pikaso.app/docs/labels.md), [images](https://pikaso.app/docs/images.md), [freehand drawing](https://pikaso.app/docs/drawing.md) and [groups](https://pikaso.app/docs/groups.md).
- **Editing**: [selection and keyboard](https://pikaso.app/docs/selection.md), [layers](https://pikaso.app/docs/layers.md), [snapping](https://pikaso.app/docs/snapping.md), [size tag](https://pikaso.app/docs/size-tag.md), [rotate and flip](https://pikaso.app/docs/rotation.md), [zoom](https://pikaso.app/docs/zoom.md), and [undo](https://pikaso.app/docs/undo.md) for all of it.
- **Results**: [save and load as JSON](https://pikaso.app/docs/json.md), [fill templates with data](https://pikaso.app/docs/templates.md), and [export images](https://pikaso.app/docs/export.md), in the browser or [in Node](https://pikaso.app/docs/node.md).

## What it leaves to you

Pikaso draws the board and nothing around it. The toolbar, the panels and the buttons are yours, in your own framework and your own style. They call the editor and listen to its [events](https://pikaso.app/docs/events.md).

## Pikaso and Konva

Pikaso is built on [Konva](https://konvajs.org), a library for drawing on a canvas. Konva gives you shapes, dragging and handles. Pikaso adds what an editor needs on top: undo, text editing, cropping, groups, snapping, templates, and saving and loading.

You can always reach the Konva object of a shape with `shape.node`, so nothing that Konva can do is out of reach.

If you only need to draw a chart or a game, Konva alone is enough. Pikaso is for the case where people edit what is on the canvas.

## What people build with it

- **Editors for posts, posters and ads**, with [text](https://pikaso.app/docs/text.md), photos and [layers](https://pikaso.app/docs/layers.md)
- **Photo editors**, with [cropping](https://pikaso.app/docs/cropping.md), [filters](https://pikaso.app/docs/filters.md) and [rotation](https://pikaso.app/docs/rotation.md)
- **Tools to mark up a picture**, with [arrows and freehand lines](https://pikaso.app/docs/drawing.md)
- **Images from data**, such as tickets or product pictures, with [templates](https://pikaso.app/docs/templates.md) on a server

## The words in these docs

|            |                                                            |
| ---------- | ---------------------------------------------------------- |
| **Editor** | What `new Pikaso()` returns. Everything starts there       |
| **Board**  | The page that people design on: `editor.board`             |
| **Shape**  | Anything on the board, also a text, a photo or a group     |
| **Node**   | The Konva object of a shape: `shape.node`                  |
| **Step**   | One change that can be undone                              |
| **Design** | All that is on a board. It is saved as [JSON](https://pikaso.app/docs/json.md) |

## Where to start

1. [Install Pikaso](https://pikaso.app/docs/installation.md)
2. [Make your first editor](https://pikaso.app/docs/quick-start.md), or [install the skill](https://pikaso.app/docs/ai.md) and let your coding agent do it
3. Coming from version 3? Read [what changed in version 4](https://pikaso.app/docs/upgrade.md).
