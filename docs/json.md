# Save and load

A design is saved as JSON, so people can close it and go on later. It has everything on the board, and every shape can still be edited after loading.

```ts
const design = editor.export.toJson()

await editor.load(design)
```

## Saving

`toJson()` returns a plain object. Store it in your database, as text or as JSON:

```ts
await fetch('/designs/42', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(editor.export.toJson())
})
```

To save without a button, see [know when to save](https://pikaso.app/docs/events.md).

## Loading

`load()` takes the object or the text. The current design stays on the board until the images and the fonts of the new one are there. If something is wrong, `load()` rejects and the board doesn't change:

```ts
try {
  await editor.load(json)
} catch (error) {
  console.error(error) // The image could not be loaded: https://…
}
```

It rejects if:

- the text isn't JSON, or the object isn't a design
- an image can't be loaded
- the design comes from a newer version of Pikaso than yours
- another `load()` starts before this one is done. The last one wins

The board gets the size of the design. The history is empty after it, and your event listeners stay.

**Read these again after loading**

`load()` and `reset()` make a new board. Don't keep `editor.board`, `editor.selection`, `editor.history` or a shape in a variable for longer than one action. Read them from `editor` each time, and find a shape by its [`id`](https://pikaso.app/docs/shapes.md).

## Images

An image that was inserted by its URL is saved as that URL. An image without one, such as a `File`, is saved inside the JSON, in `images`. The same file is only saved once, but it still makes the JSON large.

To keep it small, upload those files and replace their entries with URLs:

```ts
const design = editor.export.toJson()

design.images = await Promise.all(
  (design.images ?? []).map(async image => {
    const response = await fetch('/upload', { method: 'POST', body: image })

    return response.text()
  })
)
```

Without a server, keep the files in IndexedDB. An entry of `images` can be any text, such as your own `photo:12`. [`resolveImage`](#change-the-urls-while-loading) gets it when you load the design, and returns a URL for the file.

### Change the URLs while loading

`resolveImage` gets each URL before it is requested, and returns the one to load. Use it for signed URLs, or when your files have moved. The design keeps the old URL.

```ts
await editor.load(json, {
  resolveImage: url => `https://cdn.example.com/${url}`
})
```

It can also be `async`, or stop the loading with an error:

```ts
await editor.load(json, {
  resolveImage: url => {
    if (new URL(url, location.href).host !== 'cdn.example.com') {
      throw new Error('This image is not allowed')
    }

    return url
  }
})
```

**Designs from users**

If users can send you their own JSON, check the images like this, above all on a server. Without it, a design can make your server request any URL.

## What is in it

|                  |                                                                                   |
| ---------------- | --------------------------------------------------------------------------------- |
| `version`        | The version of the format                                                         |
| `stage`, `layer` | The size and the angle of the board                                               |
| `background`     | The photo and the color behind the shapes                                         |
| `shapes`         | Each shape with its `type`, its options in `attrs`, its `filters` and its `group` |
| `images`         | The images that have no URL                                                       |

| Saved                              | Not saved                                 |
| ---------------------------------- | ----------------------------------------- |
| Hidden and locked shapes           | Deleted shapes                            |
| The hidden parts of cropped photos | The history, the selection and the zoom   |
| Built-in and CSS filters           | [Your own filters](https://pikaso.app/docs/custom-filters.md) |
| The names of the fonts             | The fonts                                 |
| Options that you add to a node     | Listeners on a node                       |

A [custom shape](https://pikaso.app/docs/custom-shapes.md) has to be registered before its design is loaded.

A design that was saved with version 3 still loads.

## Add a design to the board

`load()` replaces everything. To add the shapes of a design to the ones that are there, as one step of the history:

```ts
await editor.import.json(json)
```

The board also gets the size of that design, and its background if it has one. Shapes keep their `id`, so if you add the same design twice, each `id` is there twice.
