# Filters

A filter changes how a shape is drawn and leaves the shape as it is. You can take it off at any time, also after the design was saved and loaded.

```ts
const photo = await editor.shapes.image.insert('/images/surf.webp', {
  x: 120,
  y: 20,
  width: 480,
  height: 320
})

photo.addFilter({ name: 'Contrast', options: { contrast: 15 } })
photo.select()
```

## Add and remove

```ts
shape.addFilter({ name: 'Contrast', options: { contrast: 20 } })

shape.removeFilter({ name: 'Contrast' })
```

The same two methods are on the selection and on the background photo:

```ts
editor.selection.addFilter({ name: 'Sepia' })

editor.board.background.image.addFilter({
  name: 'Blur',
  options: { blurRadius: 12 }
})
```

- **Several filters** work together, in the order in which you add them. Pass a list to add them as one step of the history.
- **The same filter again** replaces its options, it doesn't add up. A [CSS filter](#css-filters) with another value is a new filter.
- **`shape.filters`** is the list of what is on a shape, so this removes all of them:

```ts
shape.removeFilter(shape.filters)
```

## The filters

| Name                           | Options                                                                | Use it for                      |
| ------------------------------ | ---------------------------------------------------------------------- | ------------------------------- |
| `Blur`                         | `blurRadius`, in pixels                                                | A calm photo behind a text      |
| `Brighten`                     | `brightness`, from -1 to 1                                             | Adding light                    |
| `Brightness`                   | `brightness`, like the CSS filter: 1 changes nothing                   | A darker or lighter photo       |
| `Contrast`                     | `contrast`, from -100 to 100                                           | A flat photo                    |
| `Emboss`                       | `embossStrength`, `embossWhiteLevel`, `embossBlend`, `embossDirection` | A relief                        |
| `Enhance`                      | `enhance`, from -1 to 1                                                | Stronger colors                 |
| `Grayscale`, `Invert`, `Sepia` |                                                                        | Black and white, negative, old  |
| `HSL`                          | `luminance`                                                            | Lighter or darker colors        |
| `HSV`                          | `value`                                                                | Lighter or darker colors        |
| `Kaleidoscope`                 | `kaleidoscopePower`, `kaleidoscopeAngle`                               | Patterns                        |
| `Mask`                         | `threshold`                                                            | Hiding a plain background       |
| `Noise`                        | `noise`, from 0 to 1                                                   | Film grain                      |
| `Pixelate`                     | `pixelSize`, in pixels                                                 | Hiding a face or a number plate |
| `Posterize`                    | `levels`, from 0 to 1                                                  | Few colors, like a print        |
| `RGB`                          | `red`, `green`, `blue`, from 0 to 255                                  | One color                       |
| `RGBA`                         | `red`, `green`, `blue`, `alpha`                                        | A tint. `alpha` is its strength |
| `Solarize`                     |                                                                        | A darkroom effect               |
| `Threshold`                    | `threshold`, from 0 to 1                                               | Only black and white            |

## A slider

Each `addFilter()` is a step of the history. While someone moves a slider, that would be a lot of them. `begin()` and `end()` make one step of all changes in between:

```ts
const slider = document.querySelector('input') as HTMLInputElement
let isSliding = false

slider.addEventListener('input', () => {
  if (!isSliding) {
    editor.history.begin(image.node)
    isSliding = true
  }

  image.addFilter({
    name: 'Contrast',
    options: { contrast: slider.valueAsNumber }
  })
})

slider.addEventListener('change', () => {
  editor.history.end()
  isSliding = false
})
```

## CSS filters

These are faster, except in Safari. They are written like the `filter` of CSS:

```ts
shape.addFilter({ css: 'blur(20px)' })
shape.removeFilter({ css: 'blur(20px)' })
```

To change the value, remove the old filter first. Otherwise both are on the shape:

```ts
const change = (previous: number, next: number) =>
  editor.history.create(shape.node, () => {
    shape.removeFilter({ css: `sepia(${previous})` })
    shape.addFilter({ css: `sepia(${next})` })
  })
```

`blur`, `brightness`, `contrast`, `grayscale`, `invert` and `sepia` work everywhere. Other CSS filters, such as `hue-rotate`, don't work in Safari and Node, or together with the filters above.

## Room for a blur

A filter draws inside the edges of the shape, so a blur is cut off there. Give it some room with `padding`:

```ts
shape.addFilter({
  name: 'Blur',
  options: { blurRadius: 20 },
  padding: 20
})
```

## Good to know

- Filters are part of the [JSON](https://pikaso.app/docs/json.md) and of the exported image. [Your own filters](https://pikaso.app/docs/custom-filters.md) are the exception: a function can't be saved.
- A filter works on pixels, so it takes longer on a large photo. A shape with a filter is drawn once and then kept as a picture, and only a change of the shape or its filters runs the filter again.
- In a [larger export](https://pikaso.app/docs/export.md), a shape with a filter is enlarged like a photo, so its edges are less sharp than those of other shapes.
- A photo of [another domain](https://pikaso.app/docs/images.md) needs that domain's permission, or the filter can't read it.
