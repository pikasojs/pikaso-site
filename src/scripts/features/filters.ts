import { filters, firstFilter } from '../../filters'
import { createBoard } from '../board'
import { connectChoice, connectSlider, showCode } from './controls'

import type { Filters } from 'pikaso'

export async function startFilters(section: HTMLElement, stage: HTMLElement) {
  const editor = createBoard(stage, { width: 750, height: 600 })

  await editor.loadFromUrl('/images/dog.webp', { size: 'cover' })

  const { image } = editor.board.background
  let [filter] = filters
  let current: Filters | undefined

  const apply = (value: number) => {
    if (current) {
      image.removeFilter(current)
    }

    current = filter.create?.(value)

    if (current) {
      image.addFilter(current)
    }

    const code = filter.getCode(value)

    showCode(
      section,
      code
        ? `const { image } = editor.board.background\n\nimage.addFilter(${code})`
        : "await editor.loadFromUrl('/dog.jpg')"
    )
  }

  const slider = connectSlider(section, 'strength', apply)

  const choose = (id: string) => {
    filter = filters.find(item => item.id === id) ?? filters[0]

    const { min, max, value } = filter.range ?? { min: 0, max: 1, value: 1 }

    slider.disabled = !filter.range
    slider.min = String(min)
    slider.max = String(max)
    slider.step = String(filter.range?.step ?? 1)
    slider.value = String(value)
    apply(value)
  }

  connectChoice(section, 'filter', choose)
  choose(firstFilter)
}
