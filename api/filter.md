# Filter class

Add filters to shapes and photos, and remove them. See the name and the options of each filter.

Use it as `editor.filters`. Guides: [Filters](https://pikaso.app/docs/filters.md), [Custom filters](https://pikaso.app/docs/custom-filters.md).

## Examples

Adds a blur filter to background image:

```ts
editor.board.background.image.addFilter({
  name: 'Blur',
  options: { blurRadius: 20 }
})
```

Adds blur and contrast filters to background image:

```ts
editor.board.background.image.addFilter([
  { name: 'Blur', options: { blurRadius: 20 } },
  { name: 'Contrast', options: { contrast: 30 } }
])
```

Adds a contrast filter to all selected shapes:

```ts
editor.selection.addFilter({ name: 'Contrast', options: { contrast: 30 } })
```

Removes the contrast filter of the selected shapes:

```ts
editor.selection.removeFilter({ name: 'Contrast' })
```

Removes multiple filters. A custom filter is found by its function:

```ts
editor.selection.removeFilter([
  { name: 'Blur' },
  { customFn: theFunction },
  { name: 'Contrast' }
])
```

Adds a custom filter to all selected shapes:

```ts
editor.selection.addFilter({
  customFn: imageData => theCustomFunction(imageData)
})
```

Adds a CSS filter to all selected shapes:

```ts
editor.selection.addFilter({ css: 'blur(20px)' })
```

Lets a filter draw outside of the image, like an outline:

```ts
editor.board.background.image.addFilter({
  customFn: imageData => drawOutline(imageData),
  padding: 20
})
```

Adds a filter to any shapes:

```ts
editor.filters.apply([editor.board.background.image], { name: 'Grayscale' })
```

## Methods

### apply()

```ts
apply(shapes: ShapeModel[], filters: Filters | Filters[]): void
```

Adds one or multiple filters to the given shapes

- `shapes` [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`
- `filters` [`Filters`](https://pikaso.app/api/filter.md)`  |  `[`Filters`](https://pikaso.app/api/filter.md)`[]`: The [filter](https://pikaso.app/api/filter.md) or a list of them

### remove()

```ts
remove(
  shapes: ShapeModel[],
  filters: FilterFunctions | FilterFunctions[]
): void
```

Removes one or multiple filters from the given shapes

- `shapes` [`ShapeModel`](https://pikaso.app/api/shape-model.md)`[]`
- `filters` [`FilterFunctions`](https://pikaso.app/api/filter.md)`  |  `[`FilterFunctions`](https://pikaso.app/api/filter.md)`[]`: The [filter](https://pikaso.app/api/filter.md) or a list of them

## Filters

A filter with its options. The options that are left out have the default of. Konva

```ts
type Filters = (
  | {
      name: 'Blur'
      options?: Partial<{
        /**
         * The radius in pixels
         */
        blurRadius: number
      }>
    }
  | {
      name: 'Contrast'
      options?: Partial<{
        /**
         * The change between `-100` and `100`
         */
        contrast: number
      }>
    }
  | {
      name: 'Brighten'
      options?: Partial<{
        /**
         * The light to add, between `-1` and `1`
         */
        brightness: number
      }>
    }
  | {
      name: 'Brightness'
      options?: Partial<{
        /**
         * Multiplies the colors like the CSS filter. `1` does not change them
         */
        brightness: number
      }>
    }
  | {
      name: 'Threshold'
      options?: Partial<{
        /**
         * The level between `0` and `1` that separates black and white
         */
        threshold: number
      }>
    }
  | {
      name: 'Solarize'
      options?: Partial<{
        /**
         * Konva does not use it. The level is always in the middle
         */
        threshold: number
      }>
    }
  | {
      name: 'Mask'
      options?: Partial<{
        /**
         * How far a color can be from the one of the corners to be hidden,
         * between `0` and `255`
         */
        threshold: number
      }>
    }
  | {
      name: 'Emboss'
      options?: Partial<{
        /**
         * The depth between `0` and `1`
         */
        embossStrength: number
        /**
         * The light of the flat parts between `0` and `1`
         */
        embossWhiteLevel: number
        /**
         * Whether the image keeps its colors
         */
        embossBlend: boolean
        /**
         * The direction of the relief
         */
        embossDirection:
          | 'top-left'
          | 'top'
          | 'top-right'
          | 'right'
          | 'bottom-right'
          | 'bottom-left'
          | 'bottom'
          | 'left'
      }>
    }
  | {
      name: 'Enhance'
      options?: Partial<{
        /**
         * The strength of the colors between `-1` and `1`
         */
        enhance: number
      }>
    }
  | {
      name: 'HSL'
      options?: Partial<{
        /**
         * The light to add, between `-1` and `1`
         */
        luminance: number
      }>
    }
  | {
      name: 'HSV'
      options?: Partial<{
        /**
         * The light of the colors. `1` doubles it and `-1` halves it
         */
        value: number
      }>
    }
  | {
      name: 'Noise'
      options?: Partial<{
        /**
         * The strength between `0` and `1`
         */
        noise: number
      }>
    }
  | {
      name: 'Pixelate'
      options?: Partial<{
        /**
         * The size of the blocks in pixels
         */
        pixelSize: number
      }>
    }
  | {
      name: 'Posterize'
      options?: Partial<{
        /**
         * The number of colors between `0` and `1`. A lower value has fewer
         * colors
         */
        levels: number
      }>
    }
  | {
      name: 'RGB'
      options?: Partial<{
        /**
         * The red between `0` and `255`
         */
        red: number
        /**
         * The green between `0` and `255`
         */
        green: number
        /**
         * The blue between `0` and `255`
         */
        blue: number
      }>
    }
  | {
      name: 'RGBA'
      options?: Partial<{
        /**
         * The strength of the color between `0` and `1`
         */
        alpha: number
        /**
         * The red between `0` and `255`
         */
        red: number
        /**
         * The green between `0` and `255`
         */
        green: number
        /**
         * The blue between `0` and `255`
         */
        blue: number
      }>
    }
  | {
      name: 'Kaleidoscope'
      options?: Partial<{
        /**
         * The number of steps. Each one doubles the repeated parts
         */
        kaleidoscopePower: number
        /**
         * The angle of the repeated part in degrees
         */
        kaleidoscopeAngle: number
      }>
    }
  | { name: 'Grayscale'; options?: {} }
  | { name: 'Invert'; options?: {} }
  | { name: 'Sepia'; options?: {} }
  | {
      /**
       * Changes the pixels of the shape in place
       */
      customFn: (imageData: ImageData) => void
    }
  | {
      /**
       * The CSS filter, such as `blur(20px)`. It is faster than the other
       * filters in the browsers that support it
       *
       * `blur`, `brightness`, `contrast`, `grayscale`, `invert` and `sepia` work
       * everywhere. The other CSS filters do not work in Safari and NodeJs, or
       * together with the filters that are not CSS
       */
      css: string
    }
) & {
  /**
   * The space around the shape that the filter can draw on
   */
  padding?: number
}
```

## FilterFunctions

A filter to remove. The options do not matter

```ts
type FilterFunctions = Exclude<Filters, 'options'>
```

See [`Filters`](https://pikaso.app/api/filter.md).
