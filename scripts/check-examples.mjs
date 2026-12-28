import { isAlike } from './is-alike.mjs'

/**
 * Presses every button of the live examples on a page of the docs. Each one
 * has to work, undo has to stop at the start of the example, and reset has to
 * bring the first picture back
 */
export async function checkExamples(page) {
  const problems = []

  for (const example of await page.locator('[data-example]').all()) {
    const name = await example.getAttribute('data-example')
    const board = example.locator('[data-board]')
    const undo = example.locator('[data-tool=undo]')
    const reset = example.locator('[data-tool=reset]')

    const takePicture = async () => {
      await page.mouse.move(0, 0)
      await page.waitForTimeout(150)

      return board.screenshot()
    }

    const waitUntilDone = () =>
      example.and(page.locator(':not([data-busy])')).waitFor()

    await board.scrollIntoViewIfNeeded()
    await board.and(page.locator('[data-ready]')).waitFor()

    if (await undo.isEnabled()) {
      problems.push(`${name}: the example can be undone before it starts`)
    }

    // an example loses its selection when another one on the page is used
    await reset.click()
    await waitUntilDone()

    const first = await takePicture()

    for (const button of await example.locator('[data-action]').all()) {
      const label = (await button.textContent()).trim()

      if (await button.isDisabled()) {
        continue
      }

      await button.click()
      await waitUntilDone()

      const error = example.locator('[data-error]:not([hidden])')
      const isMeantToFail = label === 'Too long'

      if ((await error.count()) > 0 !== isMeantToFail) {
        problems.push(`${name}: "${label}" shows the wrong message`)
      }

      if (
        !isMeantToFail &&
        (await example.locator('[data-call]:not([hidden])').count()) !== 1
      ) {
        problems.push(`${name}: "${label}" does not show its code`)
      }
    }

    while (await undo.isEnabled()) {
      await undo.click()
      await waitUntilDone()
    }

    const isEmpty = await board.evaluate(element =>
      [...element.querySelectorAll('canvas')].every(canvas =>
        canvas
          .getContext('2d')
          .getImageData(0, 0, canvas.width, canvas.height)
          .data.every(value => value === 0)
      )
    )

    if (isEmpty && name !== 'drawing') {
      problems.push(`${name}: undo empties the board`)
    }

    await reset.click()
    await waitUntilDone()

    if (!(await isAlike(first, await takePicture()))) {
      problems.push(`${name}: reset does not bring the first picture back`)
    }
  }

  return problems
}
