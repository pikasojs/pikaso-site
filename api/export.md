# Export class

Turn the board into an image, a file or JSON.

Use it as `editor.export`. Guides: [Export images](https://pikaso.app/docs/export.md), [Save and load](https://pikaso.app/docs/json.md).

## Methods

### toImage()

```ts
toImage(config?: Partial<ExportImageConfig>): string
```

Exports the board as an image. It throws if the image is too large
for the browser

- `config` (optional) `Partial<`[`ExportImageConfig`](https://pikaso.app/api/export.md)`>`: The export options

**Returns** `string`: The exported image data url

See [Export.toBlob](https://pikaso.app/api/export.md) to upload the image or save it as a file

### toBlob()

```ts
toBlob(config?: Partial<ExportBlobConfig>): Promise<Blob>
```

Exports the board as a blob, which can be uploaded or saved as
a file. It rejects if the image is too large for the browser

- `config` (optional) `Partial<`[`ExportBlobConfig`](https://pikaso.app/api/export.md)`>`: The export options

**Returns** `Promise<Blob>`: The exported image

```ts
const blob = await editor.export.toBlob({
  mimeType: 'image/jpeg',
  quality: 0.9,
  pixelRatio: 2
})
```

### toJson()

```ts
toJson(): JsonData
```

Exports the board as JSON

**Returns** [`JsonData`](https://pikaso.app/api/json.md): The [JsonData](https://pikaso.app/api/json.md), an object that [Pikaso.load](https://pikaso.app/api/pikaso.md) loads again

## ExportImageConfig

The options of [Export.toImage](https://pikaso.app/api/export.md), such as `mimeType` and `pixelRatio`

```ts
type ExportImageConfig = Parameters<Konva.Stage['toDataURL']>[0]
```

## ExportBlobConfig

The options of [Export.toBlob](https://pikaso.app/api/export.md)

```ts
type ExportBlobConfig = Omit<NonNullable<ExportImageConfig>, 'callback'>
```

See [`ExportImageConfig`](https://pikaso.app/api/export.md).
