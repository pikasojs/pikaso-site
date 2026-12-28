# Node

The editor also runs in Node, without a page or a browser. Use it to make images on a server: from a [template](https://pikaso.app/docs/templates.md), for a preview of a saved design, or for a file that is larger than a phone can make.

## Install

`canvas` does the drawing. Install it next to Pikaso:

```sh
npm install pikaso konva canvas
```

## An image from a template

```ts
import { writeFile } from 'node:fs/promises'

import Pikaso from 'pikaso'

const editor = new Pikaso({ width: 1080, height: 1350 })

await editor.load(json)
await editor.fillTemplate({ city: 'Lisbon' })

const blob = await editor.export.toBlob()

await writeFile('lisbon.png', Buffer.from(await blob.arrayBuffer()))

editor.destroy()
```

There is no container, so the board needs a `width` and a `height`. `load()` then gives it the size of the design.

An editor has one board. If your server makes several images at the same time, create an editor for each one, and `destroy()` it at the end.

## Fonts

A server doesn't read your CSS. Register each font file before you load a design:

```ts
import { registerFont } from 'canvas'

registerFont('fonts/Gabarito-Bold.ttf', {
  family: 'Gabarito',
  weight: 'bold'
})
```

`family` is the name that the design uses as `fontFamily`. With a missing font, the server draws the text in another one, and it may break its lines in other places.

## Images

PNG, JPEG, GIF and SVG work. `canvas` can't read WebP, so convert those files first, or let your image server do it in `resolveImage`.

Images are loaded from their URLs. `load()` doesn't read local files unless you allow it, because a design from a user could point to any file of the server:

```ts
await editor.load(json, {
  resolveImage: url => `./public${url}`
})
```

`editor.shapes.image.insert()` reads a local path directly, because there it is your code that chooses it.

**Designs from users**

Check each URL in `resolveImage`. Otherwise a design can make your server request addresses in your own network. There is [an example](https://pikaso.app/docs/json.md).

## What is different from the browser

- There is no user, so drawing, text editing and the keyboard do nothing.
- The export makes PNG and JPEG. WebP becomes a PNG.
- CSS filters other than `blur`, `brightness`, `contrast`, `grayscale`, `invert` and `sepia` don't work.

## Servers that are bundled

Some frameworks, such as Next.js, put Pikaso into the code of your server. They take the browser version then, which loads but can't draw. Import the part that draws first:

```ts
import 'konva/canvas-backend'
import { Pikaso } from 'pikaso'
```

## With require

```js
const { Pikaso } = require('pikaso')
```

This needs a version of Node that can `require` ES modules, because Konva is one: 20.19, 22.12 or later.
