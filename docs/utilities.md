# Utilities

Pikaso uses these functions itself. They are handy when you write a [custom shape](https://pikaso.app/docs/custom-shapes.md) or a tool of your own. All of them are exported by name:

```ts
import { getPointsDistance } from 'pikaso'

getPointsDistance({ x: 0, y: 0 }, { x: 30, y: 40 }) // 50
```

| Function                                |                                                                 |
| --------------------------------------- | --------------------------------------------------------------- |
| `createImageFromUrl(url, crossOrigin?)` | Loads an image and returns a Konva image                        |
| `imageToDataUrl(file)`                  | Reads a `File` as a data URL                                    |
| `getPointsDistance(one, other)`         | The distance between two points                                 |
| `getRotatedPoint(point, angle)`         | The point after a rotation around zero. The angle is in radians |
| `rotateAroundCenter(node, degrees)`     | Turns a Konva node around its center                            |
| `convertDegreeToRadian(degrees)`        | Degrees as radians                                              |
| `convertHtmlToText(html)`               | The text of a piece of HTML                                     |
| `mergeSettings(settings)`               | Your settings merged into the defaults                          |
| `omit(object, keys)`                    | A copy of an object without these keys                          |

`defaultSettings` and `Konva` are exported too.

## Examples

The place of a corner after its shape was turned by 30 degrees around zero:

```ts
import { convertDegreeToRadian, getRotatedPoint } from 'pikaso'

const corner = getRotatedPoint({ x: 100, y: 0 }, convertDegreeToRadian(30))
```

A text that was copied from a web page, without its tags:

```ts
import { convertHtmlToText } from 'pikaso'

text.update({ text: convertHtmlToText('<b>Open</b> house') })
```

## Classes

The class of every shape is exported too, such as `TextModel`, `LabelModel` and `ImageModel`. Use them to [check what a shape is](https://pikaso.app/docs/selection.md). All types are there as well. See the [API](https://pikaso.app/api/) for the whole list.
