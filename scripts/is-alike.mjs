import sharp from 'sharp'

/**
 * Compares two pictures. A browser may draw the edges and the dashed lines of
 * a shape a little differently each time, also in the same place
 */
export async function isAlike(first, second) {
  const [before, after] = await Promise.all(
    [first, second].map(picture => sharp(picture).raw().toBuffer())
  )

  if (before.length !== after.length) {
    return false
  }

  const different = before.filter(
    (value, index) => Math.abs(value - after[index]) >= 64
  )

  return different.length < before.length / 5000
}
