# Events class

Listen to changes of the board, the shapes and the history, and see what each event brings.

Use it as `editor.events`. Guides: [Events](https://pikaso.app/docs/events.md).

## Methods

### on()

```ts
on<Name extends EventListenerNames>(
  eventName: Name | Name[],
  callback: ListenerCallback<SubscribedEvents<Name>>
): () => void
```

Subscribes to one or multiple events

- `eventName` `Name | Name[]`: The name or the names of the events. `*` stands for all of them. See [EventListenerNames](https://pikaso.app/api/events.md)
- `callback` [`ListenerCallback`](https://pikaso.app/api/events.md)`<`[`SubscribedEvents`](https://pikaso.app/api/events.md)`<Name>>`

**Returns** `() => void`: A function that unsubscribes the callback again

### off()

```ts
off<Name extends EventListenerNames>(
  eventName: Name | Name[],
  callback: ListenerCallback<SubscribedEvents<Name>>
): void
```

Unsubscribes from one or multiple events

- `eventName` `Name | Name[]`: The name or the names of the events
- `callback` [`ListenerCallback`](https://pikaso.app/api/events.md)`<`[`SubscribedEvents`](https://pikaso.app/api/events.md)`<Name>>`

### emit()

```ts
emit<Name extends keyof EventPayloads>(
  eventName: Name,
  payload: EventPayloads[Name]
): void
```

Emits an event to all subscribers of that event

- `eventName` `Name`: The name of the event
- `payload` [`EventPayloads`](https://pikaso.app/api/events.md)`[Name]`: The content of the event [EventPayloads](https://pikaso.app/api/events.md)

## EventPayloads

The content of each event

| Name | Type |
| --- | --- |
| `board:rescale` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ transform: string }>` |
| `board:zoom` | [`DataPayload`](https://pikaso.app/api/events.md)`<`[`Point`](https://pikaso.app/api/types.md)` & { scale: number }>` |
| `board:change-active-drawing` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ type: `[`Nullable`](https://pikaso.app/api/types.md)`<string> }>` |
| `shape:create` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:dragstart` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:dragmove` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:dragend` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:delete` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:rotate` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:destroy` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:undelete` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `shape:selectable` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ selectable: boolean }>` |
| `group:create` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ groupName: string }>` |
| `group:delete` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ groupName: string }>` |
| `group:undelete` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ groupName: string }>` |
| `group:destroy` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ groupName: string }>` |
| `group:attach` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ groupName: string }>` |
| `group:detach` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ groupName: string }>` |
| `group:ungroup` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ groupName: string }>` |
| `label:update-text` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ text: string }, `[`LabelModel`](https://pikaso.app/api/label-model.md)`>` |
| `text:update-text` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ text: string }, `[`TextModel`](https://pikaso.app/api/text-model.md)`>` |
| `text:editstart` | [`ShapesPayload`](https://pikaso.app/api/events.md)`<`[`LabelModel`](https://pikaso.app/api/label-model.md)`  \|  `[`TextModel`](https://pikaso.app/api/text-model.md)`>` |
| `text:editend` | [`ShapesPayload`](https://pikaso.app/api/events.md)`<`[`LabelModel`](https://pikaso.app/api/label-model.md)`  \|  `[`TextModel`](https://pikaso.app/api/text-model.md)`>` |
| `text:select` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<`[`TextSelection`](https://pikaso.app/api/text-model.md)`, `[`LabelModel`](https://pikaso.app/api/label-model.md)`  \|  `[`TextModel`](https://pikaso.app/api/text-model.md)`>` |
| `flip:x` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `flip:y` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `history:create` | [`DataPayload`](https://pikaso.app/api/events.md)`<`[`HistoryEventData`](https://pikaso.app/api/events.md)`>` |
| `history:undo` | [`DataPayload`](https://pikaso.app/api/events.md)`<`[`HistoryEventData`](https://pikaso.app/api/events.md)`>` |
| `history:redo` | [`DataPayload`](https://pikaso.app/api/events.md)`<`[`HistoryEventData`](https://pikaso.app/api/events.md)`>` |
| `history:reset` | [`DataPayload`](https://pikaso.app/api/events.md)`<`[`HistoryEventData`](https://pikaso.app/api/events.md)`>` |
| `selection:change` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `selection:move` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ axis: 'x' \| 'y'; value: number }>` |
| `selection:dragstart` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `selection:dragmove` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `selection:dragend` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `selection:transformstart` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `selection:transform` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `selection:transformend` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `selection:delete` | [`ShapesPayload`](https://pikaso.app/api/events.md) |
| `filter:add` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ filters: `[`Filters`](https://pikaso.app/api/filter.md)`  \|  `[`Filters`](https://pikaso.app/api/filter.md)`[] }>` |
| `filter:remove` | [`ShapesDataPayload`](https://pikaso.app/api/events.md)`<{ filters: `[`FilterFunctions`](https://pikaso.app/api/filter.md)`  \|  `[`FilterFunctions`](https://pikaso.app/api/filter.md)`[] }>` |
| `rotation:straighten` | [`EmptyPayload`](https://pikaso.app/api/events.md) |
| `rotation:transform` | [`EmptyPayload`](https://pikaso.app/api/events.md) |
| `crop` | [`DataPayload`](https://pikaso.app/api/events.md)`<{ options: Partial<`[`CropOptions`](https://pikaso.app/api/cropper.md)`>; rect: `[`Dimensions`](https://pikaso.app/api/types.md)`  &  `[`Point`](https://pikaso.app/api/types.md)` }>` |

## EventListenerNames

The names that a listener can subscribe to. `*` stands for all events

```ts
type EventListenerNames = '*' | keyof EventPayloads
```

See [`EventPayloads`](https://pikaso.app/api/events.md).

## ListenerCallback

The function that listens to an event

```ts
type ListenerCallback<Name extends keyof EventPayloads = keyof EventPayloads> =
  (event: EventListenerCallbackEvent<Name>) => void
```

See [`EventPayloads`](https://pikaso.app/api/events.md), [`EventListenerCallbackEvent`](https://pikaso.app/api/events.md).

## EventListenerCallbackEvent

The event that a listener gets. It is any of the events by default

```ts
type EventListenerCallbackEvent<
  Name extends keyof EventPayloads = keyof EventPayloads
> = { [Key in Name]: { name: Key } & EventPayloads[Key] }[Name]
```

See [`EventPayloads`](https://pikaso.app/api/events.md).

## SubscribedEvents

The names of the events that a subscription gets

```ts
type SubscribedEvents<Name extends EventListenerNames> =
  Name extends keyof EventPayloads ? Name : keyof EventPayloads
```

See [`EventListenerNames`](https://pikaso.app/api/events.md), [`EventPayloads`](https://pikaso.app/api/events.md).

## HistoryEventData

The data of the history events

| Name | Type | Description |
| --- | --- | --- |
| `step` | `number` | The position of the current step. It is `-1` when there is nothing to undo |
| `total` | `number` | The number of steps, with the undone ones |
| `canUndo` | `boolean` | Whether there is a step to undo |
| `canReset` | `boolean` | Whether there is a step to go back from. It is the same as `canUndo` |
| `canRedo` | `boolean` | Whether there is an undone step |

## EmptyPayload

The content of an event without shapes and data

| Name | Type |
| --- | --- |
| `shapes?` | `undefined` |
| `data?` | `undefined` |

## DataPayload

The content of an event that only has data

| Name | Type |
| --- | --- |
| `shapes?` | `undefined` |
| `data` | `Content` |

## ShapesPayload

The content of an event that only has shapes

| Name | Type |
| --- | --- |
| `shapes` | `Shape[]` |
| `data?` | `undefined` |

## ShapesDataPayload

The content of an event with shapes and data

| Name | Type |
| --- | --- |
| `shapes` | `Shape[]` |
| `data` | `Content` |

## IEmitter

An object that emits events

| Name | Type |
| --- | --- |
| `emit` | `(eventName: string, data: object) => void` |
