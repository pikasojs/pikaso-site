import { loadFonts } from '../board'
import { startCrop } from './crop'
import { startFilters } from './filters'
import { startSize } from './size'
import { startSnap } from './snap'

const features: Record<
  string,
  (section: HTMLElement, stage: HTMLElement) => Promise<void>
> = {
  crop: startCrop,
  snap: startSnap,
  size: startSize,
  filters: startFilters
}

export async function startFeature(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>('[data-board]')!

  await loadFonts()
  await features[section.dataset.feature ?? ''](section, stage)
  stage.setAttribute('data-ready', '')
}
