import type Pikaso from 'pikaso'

export default async function (editor: Pikaso) {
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
}
