# Installation

Pikaso needs [Konva](https://konvajs.org) next to it, so install both.

npm:

```sh
npm install pikaso konva
```

yarn:

```sh
yarn add pikaso konva
```

pnpm:

```sh
pnpm add pikaso konva
```

[Konva](https://konvajs.org) draws the board. It is a package of its own, so your app and Pikaso use the same copy. It has to be version 10.14 or later.

The types are part of the package, and there is no CSS to load.

## Check that it works

Give the board a container with a size, and put something on it:

```html
<div id="board" style="width: 720px; height: 440px"></div>
```

```ts
import Pikaso from 'pikaso'

const editor = new Pikaso({
  container: document.getElementById('board') as HTMLDivElement
})

editor.shapes.circle.insert({ x: 200, y: 200, radius: 80, fill: '#ff6545' })
```

You should see a circle that you can drag. If you don't:

- **Nothing shows up.** The container has no height. An empty `div` is 0 pixels high unless your CSS gives it a height.
- **An error about `canvas`.** The code runs on a server, or in a test without a browser. See [apps that render on the server](https://pikaso.app/docs/frameworks.md).
- **A warning about several Konva instances.** Your app has two versions of Konva. `npm ls konva` shows where they come from.

## With a coding agent

Claude Code, Cursor, Codex and other agents learn Pikaso 4 from the [agent skill](https://pikaso.app/docs/ai.md):

```sh
npx skills add pikasojs/pikaso
```

## With a script tag

This file has Konva inside, so it is the only one you need. `Pikaso` is a global variable then.

```html
<div id="board" style="width: 800px; height: 500px"></div>

<script src="https://unpkg.com/pikaso@4/umd/pikaso.min.js"></script>
<script>
  const editor = new Pikaso({
    container: document.getElementById('board')
  })
</script>
```

## In Node

To draw on a server, also install `canvas`. See [Node](https://pikaso.app/docs/node.md).

## Next

Build a small editor in the [quick start](https://pikaso.app/docs/quick-start.md), or read how to use Pikaso in [your framework](https://pikaso.app/docs/frameworks.md).
