# Custom filters

When none of the [20 filters](https://pikaso.app/docs/filters.md) does what you want, write a function that changes the pixels itself. This one draws a photo with two colors:

```ts
const dark = [42, 3, 58]
const light = [255, 228, 92]

const drawTwoColors = ({ data }: ImageData) => {
  for (let index = 0; index < data.length; index += 4) {
    const [red, green, blue] = data.subarray(index, index + 3)
    const gray = (0.3 * red + 0.59 * green + 0.11 * blue) / 255

    dark.forEach((color, channel) => {
      data[index + channel] = color + (light[channel] - color) * gray
    })
  }
}

const photo = await editor.shapes.image.insert('/images/singer.webp', {
  x: 120,
  y: 20,
  width: 480,
  height: 320
})

photo.addFilter({ customFn: drawTwoColors })
```

## Write one

The function gets the [`ImageData`](https://developer.mozilla.org/en-US/docs/Web/API/ImageData) of the shape and changes it in place. `data` has four numbers for each pixel, one after the other: red, green, blue and alpha, from 0 to 255.

```ts
const invert = ({ data }: ImageData) => {
  for (let index = 0; index < data.length; index += 4) {
    data[index] = 255 - data[index]
    data[index + 1] = 255 - data[index + 1]
    data[index + 2] = 255 - data[index + 2]
  }
}

shape.addFilter({ customFn: invert })
shape.removeFilter({ customFn: invert })
```

To remove the filter, pass the same function again.

A pixel with an alpha of 0 is outside of the shape. Leave it alone, or you fill the corners of a round photo.

## A filter with options

Make a function that returns the filter:

```ts
const tint = (red: number, green: number, blue: number, strength: number) => {
  return ({ data }: ImageData) => {
    for (let index = 0; index < data.length; index += 4) {
      data[index] += (red - data[index]) * strength
      data[index + 1] += (green - data[index + 1]) * strength
      data[index + 2] += (blue - data[index + 2]) * strength
    }
  }
}

const sunset = tint(255, 101, 69, 0.3)

image.addFilter({ customFn: sunset })
```

Each call of `tint()` makes a new function. Keep the one that you added, so that you can remove it. To change the strength, remove the old one and add a new one.

## Use the place of a pixel

`width` and `height` tell you where a pixel is. This makes the photo darker towards the bottom, so a white text on it is easy to read:

```ts
const shade = ({ data, width, height }: ImageData) => {
  for (let index = 0; index < data.length; index += 4) {
    const row = Math.floor(index / 4 / width)
    const light = 1 - (row / height) * 0.7

    data[index] *= light
    data[index + 1] *= light
    data[index + 2] *= light
  }
}

image.addFilter({ customFn: shade })
```

On a sharp screen, the picture has more pixels than the shape is wide. Use parts of `width` and `height`, as here, and not fixed numbers.

## Good to know

- **It isn't saved.** A function can't be part of the [JSON](https://pikaso.app/docs/json.md), so add the filter again after `load()`. Give the shape an `id` to find it.
- **It has to be fast.** It runs again each time the shape changes. Work with plain numbers, and don't create objects in the loop.
- **It draws inside the shape.** For an outline or a glow, make room with `padding`, like for [a blur](https://pikaso.app/docs/filters.md).
- **It works in [Node](https://pikaso.app/docs/node.md)** as well.
