/**
 * Turns the buttons with an attribute such as `data-shape` into a choice.
 * They don't take the focus, so the board keeps its selection
 */
export function connectChoice(
  section: HTMLElement,
  name: string,
  onChoose: (value: string) => void
) {
  const buttons = [
    ...section.querySelectorAll<HTMLButtonElement>(`button[data-${name}]`)
  ]

  buttons.forEach(button => {
    button.addEventListener('mousedown', event => event.preventDefault())
    button.addEventListener('click', () => {
      buttons.forEach(other =>
        other.setAttribute('aria-pressed', String(other === button))
      )
      onChoose(button.dataset[name] ?? '')
    })
  })
}

export function connectSlider(
  section: HTMLElement,
  name: string,
  onChange: (value: number) => void
) {
  const slider = section.querySelector<HTMLInputElement>(`input[name=${name}]`)!

  slider.addEventListener('input', () => onChange(slider.valueAsNumber))

  return slider
}

/**
 * Shows the code of the current settings with its values in color
 */
export function showCode(section: HTMLElement, code: string) {
  const parts = code.split(/('[^']*'|\b\d[\d.]*\b|\btrue\b|\bfalse\b)/)

  section.querySelector('[data-code]')!.replaceChildren(
    ...parts.map((part, index) => {
      if (index % 2 === 0) {
        return part
      }

      const value = document.createElement('b')

      value.textContent = part

      return value
    })
  )
}
