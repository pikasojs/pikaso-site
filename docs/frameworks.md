# Frameworks

The rule is the same everywhere: create the editor once its container is on the page, and destroy it when the container goes away.

## React

There is a hook that does both:

```sh
npm install pikaso-react-hook pikaso konva
```

```tsx
import usePikaso from 'pikaso-react-hook'

export function Board() {
  const [ref, editor] = usePikaso()

  const addCircle = () => {
    editor?.shapes.circle.insert({ x: 200, y: 200, radius: 50, fill: 'tomato' })
  }

  return (
    <>
      <div ref={ref} style={{ width: 720, height: 440 }} />
      <button onClick={addCircle}>Add a circle</button>
    </>
  )
}
```

`editor` is `null` until it is created. The hook takes the same [settings](https://pikaso.app/docs/settings.md) as Pikaso, and only loads it in the browser.

## Vue

```vue
<script setup lang="ts">
import { onBeforeUnmount, onMounted, shallowRef, useTemplateRef } from 'vue'

import type Pikaso from 'pikaso'

const container = useTemplateRef<HTMLDivElement>('container')
const editor = shallowRef<Pikaso>()

onMounted(async () => {
  const { Pikaso } = await import('pikaso')

  if (container.value) {
    editor.value = new Pikaso({ container: container.value })
  }
})

onBeforeUnmount(() => editor.value?.destroy())
</script>

<template>
  <div ref="container" style="width: 720px; height: 440px" />
</template>
```

Keep the editor in a `shallowRef`, not in a `ref`. A `ref` wraps everything inside of it, which breaks Konva.

## Svelte

```svelte
<script lang="ts">
  import { onMount } from 'svelte'

  import type Pikaso from 'pikaso'

  let container: HTMLDivElement
  let editor: Pikaso | undefined

  onMount(() => {
    import('pikaso').then(({ Pikaso }) => {
      if (container) {
        editor = new Pikaso({ container })
      }
    })

    return () => editor?.destroy()
  })
</script>

<div bind:this={container} style="width: 720px; height: 440px"></div>
```

## Apps that render on the server

On a server, `import 'pikaso'` loads the Node version, which needs the `canvas` package. An editor on a page doesn't need it, so load Pikaso in the browser only, with `await import('pikaso')`, like in the examples above.

To draw images on the server, see [Node](https://pikaso.app/docs/node.md).

## When the page changes its size

`rescale()` shows a board that is larger than its container smaller, so all of it fits. Call it once after creating the editor, and each time the container has a new size:

```ts
const observer = new ResizeObserver(() => editor.rescale())

observer.observe(document.getElementById('board') as HTMLDivElement)
```

A `ResizeObserver` also runs once at the start, so this covers both.

The size of the design doesn't change, only how large it is on the screen. Positions, the export and the JSON stay the same.

## Common mistakes

- **Two editors in one container.** In development, React runs effects twice. The hook handles that. If you create the editor yourself, call `destroy()` in the cleanup of the effect.
- **The editor in reactive state.** Vue's `ref`, and stores that wrap what you put in them, break Konva. Keep the editor in a plain variable, a `shallowRef` or a React `useRef`.
- **`editor.board` in a variable.** `load()` and `reset()` make a new board. Read it from `editor` each time.
- **Shapes as the state of your app.** Let the board be the one place that holds the design. Listen to [events](https://pikaso.app/docs/events.md) to update your panels, and save the [JSON](https://pikaso.app/docs/json.md).
