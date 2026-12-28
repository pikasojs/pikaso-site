# Common types

Small types that the other pages use, such as Point.

## Point

A position in pixels

| Name | Type |
| --- | --- |
| `x` | `number` |
| `y` | `number` |

## Dimensions

A size in pixels

| Name | Type |
| --- | --- |
| `width` | `number` |
| `height` | `number` |

## Nullable

A value that can be `null`

```ts
type Nullable<T> = T | null
```

## UnknownObject

An object whose keys are not known

```ts
interface UnknownObject {
  [key: string]: boolean | number | string | object | null | undefined
}
```
