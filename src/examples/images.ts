import type Pikaso from 'pikaso'
import type { ImageModel } from 'pikaso'

import type { Action } from '../scripts/examples'

export default async function (editor: Pikaso) {
  const photo = await editor.shapes.image.insert('/images/surf.webp', {
    x: 150,
    y: 40,
    width: 420,
    height: 280
  })

  photo.select()

  return photo
}

export const actions: Action<ImageModel>[] = [
  {
    label: 'Replace it',
    run: (_, photo) => photo.setImage('/images/pool.webp')
  },
  {
    label: 'Round the corners',
    run: (_, photo) => photo.update({ cornerRadius: 32 })
  },
  {
    label: 'Show a part',
    run: (_, photo) => photo.crop({ x: 60, y: 40, width: 240, height: 200 })
  },
  {
    label: 'Mirror it',
    run: (_, photo) => photo.flipX()
  }
]
