# JSON types

The format of a saved design, from the background to the attributes of each shape.

Guides: [Save and load](https://pikaso.app/docs/json.md).

## JsonData

A saved design, made by [Export.toJson](https://pikaso.app/api/export.md) and loaded by [Pikaso.load](https://pikaso.app/api/pikaso.md)

| Name | Type | Description |
| --- | --- | --- |
| `version?` | `number` | The version of the format. A JSON of v3 does not have it |
| `images?` | `string[]` | The embedded images. An entry is a data url, or the url that replaces it |
| `stage.attrs` | [`UnknownObject`](https://pikaso.app/api/types.md) | The attributes, such as `width` and `height` |
| `stage.className` | `string` | The class of the Konva node |
| `layer.attrs` | [`UnknownObject`](https://pikaso.app/api/types.md) | The attributes |
| `layer.className` | `string` | The class of the Konva node |
| `background.image` | [`JsonBackgroundNode`](https://pikaso.app/api/json.md) | The background image |
| `background.overlay` | [`JsonBackgroundNode`](https://pikaso.app/api/json.md) | The color above the image |
| `shapes` | [`JsonShape`](https://pikaso.app/api/json.md)`[]` | The shapes of the board without the deleted ones |

## JsonShape

A shape in the JSON

| Name | Type | Description |
| --- | --- | --- |
| `type?` | `string` | The name of the shape in `editor.shapes`, or `group`. It depends on the `className` if it is left out |
| `className` | `string` | The class of the Konva node, such as `Rect` |
| `attrs` | `Record<string, any>` | The attributes of the node. The `url` of an image and `fillPatternImage` are urls, or positions in the `images` of the JSON |
| `filters?` | `string[]` | The names of its filters. A custom filter has no name and is left out |
| `children?` | `Pick<`[`JsonShape`](https://pikaso.app/api/json.md)`, 'attrs' \| 'className'>[]` | The tag and the text of a label |
| `config?` | `Pick<`[`LabelConfig`](https://pikaso.app/api/label-model.md)`, 'keepScale' \| 'transformer'>` | The options of a text or a label |
| `group?` | [`Nullable`](https://pikaso.app/api/types.md)`<string \| number>` | The name of the group, or the position of the group in the `shapes` of the JSON if the name is not unique |
| `selectable?` | `boolean` | Represents whether the shape is selectable. It is left out when it is the same as `selection.interactive` of the settings |
| `zIndex?` | `number` | The position of the shape among the exported nodes of its parent |

## JsonNode

A node in the JSON

| Name | Type | Description |
| --- | --- | --- |
| `attrs` | [`UnknownObject`](https://pikaso.app/api/types.md) | The attributes of the node |
| `filters?` | `string[]` | The names of its filters. A custom filter has no name and is left out |

## JsonBackgroundNode

The image or the overlay of the background in the JSON

Extends [`JsonNode`](https://pikaso.app/api/json.md).

| Name | Type | Description |
| --- | --- | --- |
| `className` | `string` | The class of the Konva node |
| `selectable?` | `boolean` | Represents whether the node is selectable. It is not by default |
| `zIndex?` | `number` | The position of the node among the exported nodes of the board |

## PreparedJson

A checked JSON with its loaded images

| Name | Type |
| --- | --- |
| `json` | [`JsonData`](https://pikaso.app/api/json.md) |
| `images` | `Map<string, HTMLImageElement>` |
