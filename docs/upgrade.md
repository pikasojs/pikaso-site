# Upgrade to version 4

Most apps need three things: install Konva next to Pikaso, wait for `load()`, and check the [look of the selection](#selection). Designs that were saved with version 3 still load.

## Install

Konva is no longer inside of Pikaso:

```sh
npm install pikaso@4 konva
```

| Change                                                                                 | What to do                                                                                              |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| The code is ES2020                                                                     | Nothing for the browsers of the last years                                                              |
| In Node, `import Pikaso from 'pikaso'` gives the class, not an object with all exports | Use `import * as pikaso from 'pikaso'` where you read `pikaso.Pikaso`. `require('pikaso').Pikaso` stays |
| `require('pikaso')` needs a Node that can `require` ES modules                         | Use Node 20.19, 22.12 or later                                                                          |

## Loading and saving

| Change                                                                                       | What to do                                                |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `load()` changes the board when everything is loaded, not at once                            | Wait for it before you read `editor.board`                |
| `load()` rejects if the JSON, an image or a font is wrong, and keeps the current board       | Catch the error                                           |
| `load()` and `reset()` keep your event listeners                                             | Don't add them again                                      |
| The history is empty after `load()`                                                          |                                                           |
| Images without a URL are in `images` of the JSON, and the `url` of a shape is their position | Read `json.images[url]` if `url` is a number              |
| In Node, `load()` doesn't read local images                                                  | Pass [`resolveImage`](https://pikaso.app/docs/node.md)                 |
| `load()` rejects a shape or a filter that isn't registered                                   | Register your [custom shapes](https://pikaso.app/docs/custom-shapes.md) first |
| Custom filters aren't saved                                                                  | Add them again after `load()`                             |
| Hidden shapes and shapes that can't be selected are saved too                                | Delete what you don't want to save                        |
| `toImage()` and `toJson()` throw if an image is too large or not allowed to be read          | Catch the error                                           |

## Selection

| Change                                                                            | What to do                                                                          |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| It has a new look: a blue line, round handles and a rotate button below the shape | Set your color in [`selection.transformer.borderStroke`](https://pikaso.app/docs/settings.md) |
| The sizes of the handles are pixels of the screen, not of the board               | Check `anchorSize` and `borderStrokeWidth` if you set them                          |
| A shape is resized from the opposite corner. Alt resizes from the center          | Set `selection.transformer.centeredScaling: true` for the old way                   |
| A double click on a group opens it                                                | Lock parts with `isSelectable = false`                                              |

## Text

| Change                                                        | What to do                                                  |
| ------------------------------------------------------------- | ----------------------------------------------------------- |
| A double click also edits a plain `text`                      | Set `text: { editable: false }` if you have your own editor |
| The sides of a text wrap it, the corners change its font size | Set `text.config.keepScale = false` to stretch it           |
| A text without any letters is deleted after an edit           | Undo brings it back                                         |

## Events

| Change                                           | What to do                                          |
| ------------------------------------------------ | --------------------------------------------------- |
| `shape:move` is gone                             | Use `shape:dragmove`                                |
| `editor.events` can't be replaced                | Use `editor.on()` and `editor.off()`                |
| `selection:change` isn't sent if nothing changes |                                                     |
| TypeScript knows the content of each event       | With `*`, check `event.name` before you read `data` |

## History

| Change                                                                         | What to do                                                               |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `history.create(container, node, hooks)` is now `history.create(node, action)` | Make the change [inside `action`](https://pikaso.app/docs/undo.md) |
| Rotating, deleting, hiding and straightening are steps too                     |                                                                          |
| It keeps 100 steps                                                             | Set `history.limit`                                                      |

## Settings

| Change                                           | What to do          |
| ------------------------------------------------ | ------------------- |
| A list in the settings replaces the default list | Pass the whole list |

## New in version 4

[Zoom and pan](https://pikaso.app/docs/zoom.md), [templates](https://pikaso.app/docs/templates.md), [cropping a photo on the board](https://pikaso.app/docs/cropping.md), [styles for a part of a text](https://pikaso.app/docs/text.md), [text that fits its box](https://pikaso.app/docs/text.md), [layers](https://pikaso.app/docs/layers.md), [opening a group](https://pikaso.app/docs/groups.md), [duplicate](https://pikaso.app/docs/shapes.md), [CSS filters](https://pikaso.app/docs/filters.md) and [`toBlob()`](https://pikaso.app/docs/export.md).
