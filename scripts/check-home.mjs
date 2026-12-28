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
    const width = await board.evaluate(element =>
      element.style.getPropertyValue('--width')
    )
    const scale = box.width / Number(width)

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

  // the clicks of the demo on the panels must keep the selection
  await cursor.getByText('Change the words').waitFor()
  expect(
    (await chosen.textContent()) !== 'Settings',
    'the demo selects nothing'
  )

  await page.mouse.move(...(await point(240, 40)))
  await page.mouse.move(...(await point(250, 50)))
  expect(await cursor.isHidden(), 'the demo does not stop for a visitor')

  await open('cat')

  const { height } = await editor.boundingBox()

  await click(200, 80)
  expect(
    (await chosen.textContent()) === 'Headline' &&
      (await editor.boundingBox()).height === height,
    'a selection moves the page'
  )

  const isPressed = async name =>
    (await button(name).getAttribute('aria-pressed')) === 'true'

  expect(await isPressed('bold'), 'the panel does not show that a text is bold')
  await button('bold').click()
  expect(!(await isPressed('bold')), 'the panel does not follow a style')
  await button('front').click()
  expect(await button('front').isDisabled(), 'a top layer can go up')
  expect(
    (await layers.first().textContent()).trim() === 'Headline',
    'the list does not follow the order'
  )

  const eye = editor.getByRole('button', { name: 'Hide Cat' })
  const { x: place } = await eye.locator('svg').boundingBox()

  await eye.hover()
  expect(
    (await eye.locator('svg').boundingBox()).x === place,
    'the eye of a layer moves under the mouse'
  )

  const total = await layers.count()

  await editor.getByRole('button', { name: 'Hide Cat' }).click()
  expect((await layers.count()) === total, 'a hidden layer leaves the list')
  await editor.getByRole('button', { name: 'Show Cat' }).click()
  expect(
    await editor.getByRole('button', { name: 'Hide Cat' }).count(),
    'a hidden layer does not come back'
  )

  // the handle for rotating a sticker must not cover the next one
  await click(402, 397)
  await click(372, 449)
  expect(
    (await chosen.textContent()) === 'Standup',
    'the handle of a sticker covers the next one'
  )

  await open('thumbnail')
  await click(560, 90)
  expect(
    (await chosen.textContent()) === 'Big price',
    'a click selects nothing'
  )
  expect(
    await layers
      .filter({ hasText: 'Big price' })
      .locator('[aria-pressed=true]')
      .count(),
    'the list of layers does not follow the selection'
  )

  await layers.getByText('Big price').click()
  expect(
    (await chosen.textContent()) === 'Settings',
    'a second click on a layer keeps it selected'
  )
  await layers.getByText('Big price').click()
  expect(
    (await chosen.textContent()) === 'Big price',
    'a click on a layer selects nothing'
  )
  await layers.getByText('Versus').click()
  expect(
    (await chosen.textContent()) === 'Versus',
    'a click on another layer keeps the first one selected'
  )
  await layers.getByText('Big price').click({ modifiers: ['Shift'] })
  expect(
    (await chosen.textContent()) === '2 layers',
    'a click with Shift does not add a layer'
  )
  await layers.getByText('Big price').click()

  await editor.locator('[data-color="#ffffff"]').click()
  expect(await isUndoable(), 'a color is not a step of the history')
  await button('undo').click()
  expect(!(await isUndoable()), 'undo does not go back to the start')

  await page.mouse.dblclick(...(await point(560, 90)))
  await page.waitForTimeout(200)
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.type('Free')
  await click(20, 20)
  expect(await isUndoable(), 'typing on the design changes nothing')

  await open('story')
  await click(240, 260)
  await button('crop').click()
  expect(await isPressed('crop'), 'no cropping')

  const [x, y] = await point(357, 320)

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

  expect(download.suggestedFilename() === 'story.png', 'the PNG has no name')

  const form = page.locator('[data-form]')
  const post = page.locator('[data-post]')
  const getPost = () => post.getAttribute('src')
  const waitForChange = (before, text) =>
    page
      .waitForFunction(
        source =>
          document.querySelector('[data-post]').getAttribute('src') !== source,
        before,
        { timeout: 8000 }
      )
      .catch(() => expect(false, text))

  const first = await getPost()

  await form.locator('.photo').nth(1).click()
  await waitForChange(first, 'another photo changes nothing')
  expect(
    (await form.locator('[name=price]').inputValue()) === '$3,950,000',
    'another photo does not fill the form'
  )
  await page.waitForTimeout(500)

  const before = await getPost()

  await form.locator('[name=address]').fill('A'.repeat(90))
  await form.getByText('too long').waitFor()
  expect((await getPost()) === before, 'a long text changes the post')
  await form.locator('[name=address]').fill('1 Short Street')
  await waitForChange(before, 'a long text stops the form')
  expect(
    (await page.locator('[data-value=address]').textContent()) ===
      "'1 Short Street'",
    'the code does not follow the form'
  )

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

  const menu = page.locator('[data-demo=text] [data-board]')

  // the buttons are in view too, so a click on them doesn't scroll the page
  await page.locator('article[data-demo=text]').scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)

  const box = await menu.boundingBox()
  const scale = box.width / 560
  // without the outline that the board gets under the mouse
  const cut = (y, height) =>
    page.screenshot({
      clip: {
        x: box.x + 10,
        y: box.y + y * scale,
        width: box.width - 20,
        height
      }
    })

  await page.mouse.click(box.x + 120 * scale, box.y + 390 * scale)
  await page.waitForTimeout(200)

  const [title, row] = [await cut(20, 250), await cut(370, 36)]

  await page.locator('[data-demo=text] [data-do=bold]').click()
  await page.waitForTimeout(200)
  expect(title.equals(await cut(20, 250)), 'bold changes another text')
  expect(!row.equals(await cut(370, 36)), 'bold skips the selected text')

  return problems
}
