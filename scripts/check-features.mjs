/**
 * Uses the sections of the home page about cropping, snapping,
 * the size tag and the filters
 *
 * @returns The list of the problems
 */
export async function checkFeatures(page, server) {
  const problems = []
  const expect = (condition, text) => {
    if (!condition) {
      problems.push(`home page: ${text}`)
    }
  }

  const open = async name => {
    const section = page.locator(`[data-feature=${name}]`)
    const board = section.locator('[data-board]')

    await board.scrollIntoViewIfNeeded()
    await board.and(page.locator('[data-ready]')).waitFor()

    return { section, board }
  }

  const drag = async (board, [fromX, fromY], [toX, toY]) => {
    const box = await board.boundingBox()
    const width = await board.evaluate(element =>
      element.style.getPropertyValue('--width')
    )
    const scale = box.width / Number(width)

    await page.mouse.move(box.x + fromX * scale, box.y + fromY * scale)
    await page.mouse.down()
    await page.mouse.move(box.x + toX * scale, box.y + toY * scale, {
      steps: 8
    })
    await page.mouse.up()
    // away from the board, which has an outline under the mouse
    await page.mouse.move(2, 2)
    await page.waitForTimeout(200)
  }

  await page.setViewportSize({ width: 1440, height: 1050 })
  await page.goto(server)

  // the photo moves by itself, until the mouse comes
  const snap = await open('snap')

  await page.waitForTimeout(1200)

  const moving = await snap.board.screenshot()

  await page.waitForTimeout(1200)
  expect(!moving.equals(await snap.board.screenshot()), 'no photo snaps')
  await snap.section.hover()
  expect(
    (await snap.section.locator('.hand').count()) === 0,
    'the hand does not stop for a visitor'
  )

  // without the moves of the hand
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await page.mouse.move(2, 2)

  const crop = await open('crop')
  const choose = (section, name) =>
    section.getByRole('button', { name, exact: true }).click()
  const getSize = async () =>
    (await crop.section.locator('[data-size]').textContent())
      .match(/\d+/g)
      .map(Number)
  const isRatio = async ratio => {
    const [width, height] = await getSize()

    return Math.abs(width / height - ratio) < 0.01
  }
  const getPreview = () =>
    crop.section
      .locator('canvas[data-result]')
      .evaluate(canvas => canvas.toDataURL())
  const code = section => section.locator('[data-code]').textContent()

  for (const [name, ratio] of [
    ['1:1', 1],
    ['9:16', 9 / 16],
    ['16:9', 16 / 9],
    ['Circle', 1],
    ['4:5', 4 / 5]
  ]) {
    await choose(crop.section, name)
    expect(await isRatio(ratio), `the crop frame ${name} has another ratio`)
  }

  const first = await getPreview()

  await drag(crop.board, [320, 320], [370, 340])

  const moved = await getPreview()
  const frame = await getSize()

  expect(first !== moved, 'the crop frame does not move')

  for (const name of ['Off', '6 × 6', '3 × 3']) {
    const before = await crop.board.screenshot()

    await choose(crop.section, name)
    await page.waitForTimeout(100)
    expect(
      !before.equals(await crop.board.screenshot()),
      `the guides ${name} change nothing`
    )
  }

  for (const shade of ['0.1', '0.2', '0.4', '0.5', '0.7', '0.8']) {
    await crop.section.locator('[name=shade]').fill(shade)
  }

  const [width, height] = await getSize()

  expect(
    Math.abs(width - frame[0]) <= 2 && Math.abs(height - frame[1]) <= 2,
    'the settings change the size of the crop frame'
  )

  await choose(crop.section, 'The photo')

  const still = await getPreview()

  await drag(crop.board, [320, 320], [400, 380])

  const panned = await getPreview()

  expect(still !== panned, 'the photo does not move behind the frame')
  await crop.section.locator('[name=shade]').fill('0.3')
  expect(panned === (await getPreview()), 'the shade moves the photo')
  expect((await code(crop.section)).includes('0.3'), 'the code stays the same')
  await crop.section.locator('[name=zoom]').fill('2.5')
  expect(panned !== (await getPreview()), 'the zoom changes nothing')

  const isBoardRatio = async ratio => {
    const { width, height } = await crop.board.boundingBox()

    return Math.abs(width / height - ratio) < 0.01
  }

  await choose(crop.section, 'Crop')
  await crop.section.getByText('Start again').waitFor()
  expect(await isBoardRatio(4 / 5), 'the board does not follow the crop')
  await choose(crop.section, 'Start again')
  expect(await isBoardRatio(1), 'the photo does not come back')

  // two drops at different places end at the same one, if they snap
  await open('snap')

  const dropTwice = async () => {
    await drag(snap.board, [630, 400], [416, 407])

    const near = await snap.board.screenshot()

    await drag(snap.board, [416, 407], [420, 407])

    return near.equals(await snap.board.screenshot())
  }

  expect(await dropTwice(), 'a photo does not snap')
  await choose(snap.section, 'Off')
  await drag(snap.board, [416, 407], [630, 400])
  expect(!(await dropTwice()), 'a photo snaps while it is off')
  await choose(snap.section, 'On')
  await choose(snap.section, 'Dashed')
  expect((await code(snap.section)).includes('dash'), 'no dashed lines')

  const size = await open('size')

  for (const name of ['Dark', 'White pill', 'Yellow']) {
    const before = await size.board.screenshot()

    await choose(size.section, name)
    await page.waitForTimeout(300)
    expect(
      !before.equals(await size.board.screenshot()),
      `the size tag ${name} looks the same`
    )
  }

  for (const [index, name] of ['A box', 'A circle', 'A triangle'].entries()) {
    const before = await size.board.screenshot()
    const x = 600 + index * 10

    await choose(size.section, name)
    await drag(size.board, [x, 380], [x + 90, 470])
    expect(
      !before.equals(await size.board.screenshot()),
      `${name} is not drawn`
    )
  }

  const filters = await open('filters')

  await choose(filters.section, 'Original')
  await page.waitForTimeout(200)

  const original = await filters.board.screenshot()
  const slider = filters.section.locator('[name=strength]')

  for (const button of await filters.section
    .locator('[data-filter]:not([data-filter=original])')
    .all()) {
    const name = (await button.textContent()).trim()

    await button.click()
    await page.waitForTimeout(150)

    const filtered = await filters.board.screenshot()

    expect(!original.equals(filtered), `the filter ${name} changes nothing`)

    if (await slider.isEnabled()) {
      await slider.fill(await slider.getAttribute('max'))
      await page.waitForTimeout(150)
      expect(
        !filtered.equals(await filters.board.screenshot()),
        `the strength of ${name} changes nothing`
      )
    }
  }

  await choose(filters.section, 'Original')
  await page.waitForTimeout(200)
  expect(
    original.equals(await filters.board.screenshot()),
    'a filter stays on the photo'
  )
  await page.emulateMedia({ reducedMotion: null })

  return problems
}
