import Pikaso from 'pikaso'

import { designs, designSize } from '../designs'
import { loadFonts } from './board'

/**
 * Creates the function that draws a design as a picture.
 * It gets the values for the texts of the design by their id
 */
export async function createPrinter(id: string, pixelRatio = 1) {
  await loadFonts()

  const container = document.createElement('div')

  container.style.cssText = `position:fixed;left:-9999px;top:0;width:${designSize.width}px;height:${designSize.height}px`
  container.setAttribute('aria-hidden', 'true')
  document.body.append(container)

  const editor = new Pikaso({
    container,
    ...designSize,
    selection: { interactive: false }
  })

  await editor.load(designs.find(design => design.id === id)!.json)

  let queue = Promise.resolve('')

  const print = async (values: Record<string, string>) => {
    await editor.fillTemplate(values)

    return editor.export.toImage({ pixelRatio })
  }

  // one board draws all the posters, so they take turns, also after one of
  // them has failed
  return (values: Record<string, string> = {}) => {
    const picture = queue.then(() => print(values))

    queue = picture.catch(() => '')

    return picture
  }
}
