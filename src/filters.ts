import type { Filters } from 'pikaso'

export interface PhotoFilter {
  id: string
  name: string

  /**
   * The range of the slider and the value at the start
   */
  range?: { min: number; max: number; step: number; value: number }

  create?: (value: number) => Filters

  /**
   * The code of the filter on the page
   */
  getCode: (value: number) => string
}

const withOption = (name: string, option: string) => (value: number) =>
  `{\n  name: '${name}',\n  options: { ${option}: ${value} }\n}`

const dark = [42, 3, 58]
const light = [255, 214, 92]

/**
 * Colors a photo with only two colors
 */
const drawTwoColors = ({ data }: ImageData) => {
  for (let index = 0; index < data.length; index += 4) {
    const [red, green, blue] = data.subarray(index, index + 3)
    const gray = (0.3 * red + 0.59 * green + 0.11 * blue) / 255

    dark.forEach((color, channel) => {
      data[index + channel] = color + (light[channel] - color) * gray
    })
  }
}

/**
 * The filter that the photo has at the start
 */
export const firstFilter = 'two-colors'

/**
 * The filters of the home page.
 * Run `npm run pictures` after a change to redraw their previews
 */
export const filters: PhotoFilter[] = [
  { id: 'original', name: 'Original', getCode: () => '' },
  {
    id: 'grayscale',
    name: 'Grayscale',
    create: () => ({ name: 'Grayscale' }),
    getCode: () => "{ name: 'Grayscale' }"
  },
  {
    id: 'sepia',
    name: 'Sepia',
    create: () => ({ name: 'Sepia' }),
    getCode: () => "{ name: 'Sepia' }"
  },
  {
    id: 'two-colors',
    name: 'Your own',
    create: () => ({ customFn: drawTwoColors }),
    getCode: () => '{\n  customFn: drawTwoColors\n}'
  },
  {
    id: 'contrast',
    name: 'Contrast',
    range: { min: -60, max: 80, step: 1, value: 45 },
    create: contrast => ({ name: 'Contrast', options: { contrast } }),
    getCode: withOption('Contrast', 'contrast')
  },
  {
    id: 'blur',
    name: 'Blur',
    range: { min: 0, max: 40, step: 1, value: 14 },
    create: blurRadius => ({ name: 'Blur', options: { blurRadius } }),
    getCode: withOption('Blur', 'blurRadius')
  },
  {
    id: 'pixelate',
    name: 'Pixelate',
    range: { min: 2, max: 50, step: 1, value: 18 },
    create: pixelSize => ({ name: 'Pixelate', options: { pixelSize } }),
    getCode: withOption('Pixelate', 'pixelSize')
  },
  {
    id: 'noise',
    name: 'Noise',
    range: { min: 0, max: 2, step: 0.1, value: 1.4 },
    create: noise => ({ name: 'Noise', options: { noise } }),
    getCode: withOption('Noise', 'noise')
  },
  {
    id: 'posterize',
    name: 'Posterize',
    range: { min: 0.004, max: 0.04, step: 0.004, value: 0.012 },
    create: levels => ({ name: 'Posterize', options: { levels } }),
    getCode: withOption('Posterize', 'levels')
  },
  {
    id: 'threshold',
    name: 'Threshold',
    range: { min: 0.1, max: 0.9, step: 0.05, value: 0.45 },
    create: threshold => ({ name: 'Threshold', options: { threshold } }),
    getCode: withOption('Threshold', 'threshold')
  },
  {
    id: 'emboss',
    name: 'Emboss',
    range: { min: 0.1, max: 1, step: 0.05, value: 0.6 },
    create: embossStrength => ({ name: 'Emboss', options: { embossStrength } }),
    getCode: withOption('Emboss', 'embossStrength')
  },
  {
    id: 'kaleidoscope',
    name: 'Kaleidoscope',
    range: { min: 2, max: 12, step: 1, value: 4 },
    create: value => ({
      name: 'Kaleidoscope',
      options: { kaleidoscopePower: Math.round(value), kaleidoscopeAngle: 0 }
    }),
    getCode: withOption('Kaleidoscope', 'kaleidoscopePower')
  }
]
