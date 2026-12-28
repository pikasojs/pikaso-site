import { loadFonts } from '../board'
import { startCrop } from './crop'
import { startData } from './data'
import { startFilters } from './filters'
import { startLabels } from './labels'
import { startSize } from './size'
import { startSnap } from './snap'
import { startSpeed } from './speed'

const features: Record<
  string,
  (section: HTMLElement, stage: HTMLElement) => Promise<void>
> = {
  crop: startCrop,
  snap: startSnap,
  size: startSize,
  filters: startFilters,
  labels: startLabels,
  data: startData,
  speed: startSpeed
}

export async function startFeature(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>('[data-board]')!

  await loadFonts()
  await features[section.dataset.feature ?? ''](section, stage)
  stage.setAttribute('data-ready', '')
}
