# Pikaso class

The editor itself: load a photo or a design, undo, listen to events, and reach all other parts.

Use it as `editor`. Guides: [Quick start](https://pikaso.app/docs/quick-start.md), [Save and load](https://pikaso.app/docs/json.md), [Templates](https://pikaso.app/docs/templates.md).

## new Pikaso()

```ts
new Pikaso<Shapes extends BaseShapes = BaseShapes>(
  settings: Settings,
  registerShapes?: RegisterShapesFn<Shapes>
)
```

Creates a new editor instance

- `settings` [`Settings`](https://pikaso.app/api/settings.md): The editor settings
- `registerShapes` (optional) [`RegisterShapesFn`](https://pikaso.app/api/pikaso.md)`<Shapes>`: Returns the drawers of the custom shapes

```ts
const editor = new Pikaso({
  container: document.getElementById('myDiv') as HTMLDivElement
})
```

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `board` | [`Board`](https://pikaso.app/api/board.md) | Represents the [Board](https://pikaso.app/api/board.md), which has the shapes and the background |
| `export` | [`Export`](https://pikaso.app/api/export.md) | Represents the [Export](https://pikaso.app/api/export.md), which exports images, files and JSON |
| `import` | `Import` | Represents the Import. Use [load](https://pikaso.app/api/pikaso.md) to load a JSON |
| `shapes` | [`BaseShapes`](https://pikaso.app/api/drawers.md) | Represents the drawers, which insert the shapes and let the user draw them |
| `selection` | [`Selection`](https://pikaso.app/api/selection.md) | Represents the [Selection](https://pikaso.app/api/selection.md), which selects and changes shapes |
| `zoom` | [`Zoom`](https://pikaso.app/api/zoom.md) | Represents the [Zoom](https://pikaso.app/api/zoom.md), which zooms and pans the board |
| `rotation` | [`Rotation`](https://pikaso.app/api/rotation.md) | Represents the [Rotation](https://pikaso.app/api/rotation.md), which rotates the board |
| `cropper` | [`Cropper`](https://pikaso.app/api/cropper.md) | Represents the [Cropper](https://pikaso.app/api/cropper.md), which crops the board |
| `flip` | [`Flip`](https://pikaso.app/api/rotation.md) | Represents the [Flip](https://pikaso.app/api/rotation.md), which flips the board or shapes |
| `events` | [`Events`](https://pikaso.app/api/events.md) | Represents the [Events](https://pikaso.app/api/events.md). The methods [on](https://pikaso.app/api/pikaso.md) and [off](https://pikaso.app/api/pikaso.md) of the editor are shortcuts to it |
| `history` | [`History`](https://pikaso.app/api/history.md) | Represents the [History](https://pikaso.app/api/history.md), which undoes and redoes |
| `filters` | [`Filter`](https://pikaso.app/api/filter.md) | Represents the [Filter](https://pikaso.app/api/filter.md), which adds filters to shapes |
| `snapGrid` | [`SnapGrid`](https://pikaso.app/api/snap-grid.md) | Represents the [SnapGrid](https://pikaso.app/api/snap-grid.md), which aligns dragged shapes |

## Methods

### loadFromFile()

```ts
loadFromFile(file: File, options?: Partial<BackgroundOptions>): Promise<void>
```

Loads the background image from the given file. This method is a shortcut to [Background.setImageFromFile](https://pikaso.app/api/background.md)

- `file` `File`: The image file
- `options` (optional) `Partial<`[`BackgroundOptions`](https://pikaso.app/api/background.md)`>`: The background options

### loadFromUrl()

```ts
loadFromUrl(url: string, options?: Partial<BackgroundOptions>): Promise<void>
```

Loads the background image from url. This method is a shortcut to [Background.setImageFromUrl](https://pikaso.app/api/background.md)

- `url` `string`: The image url
- `options` (optional) `Partial<`[`BackgroundOptions`](https://pikaso.app/api/background.md)`>`: The background options

### rescale()

```ts
rescale(): void
```

Fits the board into its container. The board is never larger than its real
size

This method is a shortcut to [Board.rescale](https://pikaso.app/api/board.md)

Call it again when the size of the container changes

```ts
const editor = new Pikaso({
  container: document.getElementById('myDiv') as HTMLDivElement
})

window.addEventListener('resize', () => {
  editor.rescale()
})
```

### undo()

```ts
undo(): void
```

Reverses the last action

### redo()

```ts
redo(): void
```

Reverses the last [undo](https://pikaso.app/api/pikaso.md)

### on()

```ts
on<Name extends EventListenerNames>(
  name: Name | Name[],
  callback: ListenerCallback<SubscribedEvents<Name>>
): () => void
```

Subscribes to one or multiple events

This method is a shortcut to [Events.on](https://pikaso.app/api/events.md)

- `name` `Name | Name[]`
- `callback` [`ListenerCallback`](https://pikaso.app/api/events.md)`<`[`SubscribedEvents`](https://pikaso.app/api/events.md)`<Name>>`

**Returns** `() => void`: A function that unsubscribes the callback again

```ts
const unsubscribe = editor.on('board:zoom', ({ data }) => {
  console.log(data.scale)
})

unsubscribe()
```

### off()

```ts
off<Name extends EventListenerNames>(
  name: Name | Name[],
  callback: ListenerCallback<SubscribedEvents<Name>>
): void
```

Unsubscribes from one or multiple events

This method is a shortcut to [Events.off](https://pikaso.app/api/events.md)

- `name` `Name | Name[]`
- `callback` [`ListenerCallback`](https://pikaso.app/api/events.md)`<`[`SubscribedEvents`](https://pikaso.app/api/events.md)`<Name>>`

### reset()

```ts
reset(): void
```

Resets everything and reinitializes the editor. The event listeners and
the options of the snap grid are kept

### load()

```ts
load(source: string | JsonData, options?: Partial<LoadOptions>): Promise<void>
```

Replaces the workspace with the given JSON. The current workspace stays
until everything is loaded, and nothing changes if it rejects

It rejects if the JSON is not valid, an image or a font cannot be loaded,
or the workspace is loaded, reset or destroyed again before it finishes

- `source` `string | `[`JsonData`](https://pikaso.app/api/json.md): The [JSON](https://pikaso.app/api/json.md) string or object
- `options` (optional) `Partial<`[`LoadOptions`](https://pikaso.app/api/pikaso.md)`>`

```ts
await editor.load(json)
```

Changes the url of the images:

```ts
await editor.load(json, {
  resolveImage: url => `https://cdn.example.com/${url}`
})
```

### fillTemplate()

```ts
fillTemplate(values: TemplateValues): Promise<void>
```

Fills the texts, the labels and the images that have the given ids. It
waits for the images and the fonts, and is one step of the history

It rejects and changes nothing if an id is unknown or used twice, a shape
cannot have the value, an image or a font cannot be loaded, or a text does
not fit its box

- `values` [`TemplateValues`](https://pikaso.app/api/pikaso.md)

```ts
await editor.fillTemplate({ price: '$1,250,000', photo: '<IMAGE_URL>' })
```

### destroy()

```ts
destroy(): void
```

Removes the editor from the page and stops listening to the mouse and the
keyboard. The editor cannot be used after that

```ts
editor.destroy()
```

## LoadOptions

The options of [Pikaso.load](https://pikaso.app/api/pikaso.md)

| Name | Type | Description |
| --- | --- | --- |
| `resolveImage` | `(url: string) => string \| Promise<string>` | Checks or changes the url of each image before it is loaded. Throw an error to stop loading. The exported JSON keeps the original url |

## TemplateValues

The new value of the shapes by their id. It is the text of a text or a label,
and the url or the file of an image

```ts
type TemplateValues = Record<string, string | File>
```

## RegisterShapesFn

Creates the drawers of the custom shapes for a new board

```ts
type RegisterShapesFn<T> = (board: Board) => Omit<T, keyof BaseShapes>
```

See [`Board`](https://pikaso.app/api/board.md), [`BaseShapes`](https://pikaso.app/api/drawers.md).
