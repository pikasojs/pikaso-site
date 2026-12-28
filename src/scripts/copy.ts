// Copies the text of a button, and says so on the button
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(button => {
  const label = button.querySelector('[aria-live]')
  const text = label?.textContent ?? ''

  button.addEventListener('click', async () => {
    if (!label) {
      return
    }

    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '')
      label.textContent = 'Copied'
    } catch {
      label.textContent = 'Not copied'
    }

    setTimeout(() => {
      label.textContent = text
    }, 1500)
  })
})
