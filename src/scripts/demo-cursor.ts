import { LabelModel } from 'pikaso'

import type { Pikaso, ShapeModel } from 'pikaso'

interface Point {
  x: number
  y: number
}

const wait = (time: number) =>
  new Promise<void>(resolve => setTimeout(resolve, time))

/**
 * A cursor that uses the editor by itself until somebody takes over.
 * It sends real mouse events to the board, so everything it shows is Pikaso
 */
export class DemoCursor {
  private readonly root: HTMLElement
  private readonly editor: Pikaso
  private readonly cursor: HTMLElement
  private readonly toggle: HTMLButtonElement

  /**
   * The place inside the root, so it holds while the page scrolls
   */
  private position: Point = { x: 0, y: 0 }
  private pressed = false
  private visible = false

  /**
   * The current run. A new run or a stop makes the previous one end
   */
  private run = 0

  constructor(root: HTMLElement, editor: Pikaso) {
    this.root = root
    this.editor = editor
    this.cursor = root.querySelector<HTMLElement>('[data-cursor]')!
    this.toggle = root.querySelector<HTMLButtonElement>('[data-demo]')!

    const takeOver = (event: Event) => {
      if (event.isTrusted) {
        this.stop()
      }
    }

    const panels = root.querySelector<HTMLElement>('[data-panels]')!

    panels.addEventListener('pointermove', takeOver, { passive: true })
    panels.addEventListener('pointerdown', takeOver, { passive: true })
    panels.addEventListener('focusin', takeOver)

    this.toggle.hidden = false
    this.toggle.addEventListener('click', () =>
      this.isPlaying ? this.stop() : this.play()
    )

    new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting
      },
      { threshold: 0.3 }
    ).observe(panels)
  }

  public get isPlaying() {
    return this.run > 0 && !this.cursor.hidden
  }

  public async play() {
    const run = this.run + 1
    const scenes = [
      this.playCat,
      this.playThumbnail,
      this.playListing,
      this.playStory
    ]
    const { width, height } = this.root.getBoundingClientRect()

    this.run = run
    this.position = { x: width * 0.7, y: height * 0.8 }
    this.cursor.hidden = false
    this.toggle.textContent = 'Stop the demo'
    this.place()
    this.say('Open a template')

    try {
      await this.pause(700, run)
      await this.click(this.getMiddle('[data-design=cat]'), run)

      for (let index = 0; ; index = (index + 1) % scenes.length) {
        await scenes[index].call(this, run)
      }
    } catch (error) {
      // a stopped run ends with an error, which is the expected way out
      if (run === this.run) {
        this.stop()
        throw error
      }
    }
  }

  public stop() {
    if (!this.isPlaying) {
      return
    }

    this.run++
    this.cursor.hidden = true
    this.toggle.textContent = 'Play the demo'

    if (this.pressed) {
      this.release()
    }
  }

  private async playCat(run: number) {
    this.say('Pick a color')
    await this.click(this.getPoint(420, 232), run)
    await this.click(this.getMiddle('[data-color="#8f6bff"]'), run)

    this.say('Change the words')
    await this.click(this.getPoint(320, 152), run)
    await this.type('Punch line', '', 'meetings.', 'Mondays.', run)

    this.say('Delete a layer')
    await this.click(this.getPoint(352, 503), run)
    await this.click(this.getMiddle('[data-do=delete]'), run)
  }

  private async playThumbnail(run: number) {
    this.say('Open a template')
    await this.click(this.getMiddle('[data-design=thumbnail]'), run)

    this.say('Change the price')
    await this.click(this.getPoint(560, 90), run)
    await this.type('Big price', '$', '1,000', '5,000', run)

    this.say('Pick a color')
    await this.click(this.getMiddle('[data-color="#ffffff"]'), run)

    this.say('Drag, and it snaps')
    await this.drag(this.getPoint(346, 218), this.getPoint(381, 330), run)

    this.say('Undo anything')
    await this.click(this.getMiddle('[data-do=undo]'), run)
  }

  private async playListing(run: number) {
    this.say('Open a template')
    await this.click(this.getMiddle('[data-design=listing]'), run)

    this.say('Change the price')
    await this.click(this.getPoint(150, 400), run)
    await this.type('price', '$2,', '480,000', '350,000', run)

    this.say('And the label')
    await this.click(this.getPoint(80, 44), run)
    await this.type('status', '', 'Just listed', 'New price', run)
    await this.click(this.getMiddle('[data-color="#ffffff"]'), run)
  }

  private async playStory(run: number) {
    this.say('Open a template')
    await this.click(this.getMiddle('[data-design=story]'), run)

    this.say('Flip the photo')
    await this.click(this.getPoint(220, 260), run)
    await this.click(this.getMiddle('[data-do=flip]'), run)
    await this.pause(500, run)

    this.say('Add a filter')
    await this.click(this.getMiddle('[data-do=gray]'), run)
    await this.pause(500, run)

    this.say('Make it larger')
    await this.click(this.getPoint(120, 470), run)

    const { x, y, width } = this.find('Title').node.getClientRect({
      relativeTo: this.editor.board.stage,
      skipShadow: true
    })
    const corner = { x: x + width, y }

    await this.drag(
      this.getPoint(corner.x, corner.y),
      this.getPoint(corner.x + 26, corner.y - 18),
      run
    )

    this.say('Start again')
    await this.click(this.getMiddle('[data-design=cat]'), run)
  }

  private say(text: string) {
    this.cursor.querySelector('span')!.textContent = text
  }

  /**
   * Waits for the time, and for the editor to be on the screen
   */
  private async pause(time: number, run: number) {
    await wait(time)

    while (run === this.run && (!this.visible || document.hidden)) {
      await wait(200)
    }

    if (run !== this.run) {
      throw new Error('The demo is stopped')
    }
  }

  /**
   * Moves the cursor. The layout can change during a move,
   * so the target is asked again for each frame
   */
  private async glide(getTarget: () => Point, run: number, time = 800) {
    const start = performance.now()
    const from = this.position

    for (let part = 0; part < 1;) {
      await new Promise(requestAnimationFrame)
      await this.pause(0, run)

      const { left, top } = this.root.getBoundingClientRect()
      const target = getTarget()

      part = Math.min(1, (performance.now() - start) / time)

      const eased = part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2

      this.position = {
        x: from.x + (target.x - left - from.x) * eased,
        y: from.y + (target.y - top - from.y) * eased
      }
      this.place()
      this.send('mousemove')
    }
  }

  private async click(getTarget: () => Point, run: number) {
    await this.glide(getTarget, run)
    await this.pause(120, run)

    const { x, y } = this.getClientPosition()
    const button = document.elementFromPoint(x, y)?.closest('button')

    // a press outside of the board would make it drop its selection
    if (button && this.root.contains(button)) {
      this.cursor.toggleAttribute('data-pressed', true)
      await this.pause(120, run)
      this.cursor.toggleAttribute('data-pressed', false)
      button.click()
    } else {
      this.press()
      await this.pause(120, run)
      this.release()
    }

    await this.pause(560, run)
  }

  private async drag(from: () => Point, to: () => Point, run: number) {
    await this.glide(from, run)
    await this.pause(150, run)
    this.press()
    await this.pause(120, run)
    await this.glide(to, run, 1300)
    await this.pause(450, run)
    this.release()
    await this.pause(700, run)
  }

  private async type(
    id: string,
    before: string,
    from: string,
    to: string,
    run: number
  ) {
    const shape = this.find(id)

    const write = (end: string) => {
      const text = before + end

      return shape instanceof LabelModel
        ? shape.updateText({ text })
        : shape.update({ text })
    }

    for (let length = from.length; length >= 0; length--) {
      write(from.slice(0, length))
      await this.pause(45, run)
    }

    for (let length = 1; length <= to.length; length++) {
      write(to.slice(0, length))
      await this.pause(85, run)
    }

    await this.pause(500, run)
  }

  private place() {
    const { x, y } = this.position

    this.cursor.style.translate = `${x}px ${y}px`
    this.cursor.toggleAttribute('data-turned', x > this.root.offsetWidth - 170)
  }

  private press() {
    this.pressed = true
    this.cursor.toggleAttribute('data-pressed', true)
    this.send('mousedown')
  }

  private release() {
    this.pressed = false
    this.cursor.toggleAttribute('data-pressed', false)
    this.send('mouseup')
  }

  private send(type: string) {
    const { x, y } = this.getClientPosition()

    // loading a design makes a new stage, so it is read for each event
    this.editor.board.stage.content.dispatchEvent(
      new MouseEvent(type, {
        clientX: x,
        clientY: y,
        buttons: this.pressed ? 1 : 0,
        bubbles: true
      })
    )
  }

  private getClientPosition() {
    const { left, top } = this.root.getBoundingClientRect()

    return { x: this.position.x + left, y: this.position.y + top }
  }

  private find(id: string): ShapeModel {
    return this.editor.board.activeShapes.find(({ node }) => node.id() === id)!
  }

  /**
   * Returns the place of a point of the board on the screen
   */
  private getPoint(x: number, y: number) {
    return () => {
      const { stage } = this.editor.board
      const box = stage.content.getBoundingClientRect()
      const scale = box.width / stage.width()

      return { x: box.left + x * scale, y: box.top + y * scale }
    }
  }

  private getMiddle(selector: string) {
    return () => {
      const box = this.root
        .querySelector<HTMLElement>(selector)!
        .getBoundingClientRect()

      return { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    }
  }
}
