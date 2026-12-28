/**
 * Uses the editor of the home page with a real mouse and keyboard
 *
 * @returns The list of the problems
 */
export async function checkHome(page, server) {
  const problems = []
  const expect = (condition, text) => {
    if (!condition) {
      problems.push(`home page: ${text}`)
    }
  }

  const editor = page.locator('#editor')
  const board = editor.locator('[data-board]')
  const chosen = editor.locator('[data-chosen]')
  const cursor = editor.locator('[data-cursor]')
  const layers = editor.locator('[data-layers] li')
  const button = name => editor.locator(`[data-do=${name}]`)
  const isUndoable = () => button('undo').isEnabled()

  const point = async (x, y) => {
    const box = await board.boundingBox()
    const scale = box.width / 480

    return [box.x + x * scale, box.y + y * scale]
  }

  const click = async (x, y) => {
    await page.mouse.click(...(await point(x, y)))
    await page.waitForTimeout(150)
  }

  const open = async id => {
    await editor.locator(`[data-design=${id}]`).click()
    await page
      .locator(`[data-design=${id}][aria-pressed=true]`)
      .waitFor({ timeout: 5000 })
    await page.waitForTimeout(200)
  }

  await page.setViewportSize({ width: 1440, height: 1050 })
  await page.goto(server)
  await board.and(page.locator('[data-ready]')).waitFor()
  await cursor.waitFor()
  expect(await cursor.isVisible(), 'the demo does not start')

  await page.mouse.move(...(await point(240, 40)))
  await page.mouse.move(...(await point(250, 50)))
  expect(await cursor.isHidden(), 'the demo does not stop for a visitor')

  await open('pizza')
  await click(200, 160)
  expect((await chosen.textContent()) === 'Title', 'a click selects nothing')
  expect(
    await layers
      .filter({ hasText: 'Title' })
      .locator('[aria-pressed=true]')
      .count(),
    'the list of layers does not follow the selection'
  )

  await editor.locator('[data-color="#ffd23f"]').click()
  expect(await isUndoable(), 'a color is not a step of the history')
  await button('undo').click()
  expect(!(await isUndoable()), 'undo does not go back to the start')

  await page.mouse.dblclick(...(await point(200, 160)))
  await page.waitForTimeout(200)
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.type('Free pizza')
  await click(20, 450)
  expect(await isUndoable(), 'typing on the design changes nothing')

  await open('surf')
  await click(240, 250)
  await button('crop').click()
  expect((await button('crop').textContent()) === 'Done', 'no cropping')

  const [x, y] = await point(476, 300)

  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x - 90, y, { steps: 6 })
  await page.mouse.up()
  await button('crop').click()
  expect(await isUndoable(), 'a crop is not a step of the history')

  const count = await layers.count()

  await button('gray').click()
  await button('flip').click()
  await button('duplicate').click()
  expect((await layers.count()) === count + 1, 'duplicate adds no layer')
  await button('delete').click()
  expect((await layers.count()) === count, 'delete removes no layer')

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    button('save').click()
  ])

  expect(download.suggestedFilename() === 'surf.png', 'the PNG has no name')

  const posters = page.locator('.posts img')

  await page.locator('[data-row="0"] input[name=city]').fill('Rotterdam')
  await page.waitForFunction(
    () => document.querySelector('.posts img').src.startsWith('data:'),
    null,
    { timeout: 8000 }
  )
  expect(
    (await posters.nth(1).getAttribute('src')).endsWith('tour-2.webp'),
    'another poster changes too'
  )

  await page.locator('[data-row="0"] input[name=city]').fill('A'.repeat(60))
  await page.locator('[data-row="0"][data-invalid]').waitFor()
  await page.locator('[data-row="1"] input[name=city]').fill('Bergen')
  await page
    .locator('.posts img:nth-child(2)[src^="data:"]')
    .waitFor()
    .catch(() => expect(false, 'a long name stops the other posters'))

  for (const demo of await page.locator('article[data-demo]').all()) {
    const stage = demo.locator('[data-board]')

    await stage.scrollIntoViewIfNeeded()
    await stage.and(page.locator('[data-ready]')).waitFor()
    await page.waitForTimeout(500)

    for (const action of await demo.locator('button').all()) {
      const before = await stage.screenshot()

      await action.click()
      await page.waitForTimeout(250)
      expect(
        !before.equals(await stage.screenshot()),
        `the button ${await action.textContent()} changes nothing`
      )
    }
  }

  return problems
}
