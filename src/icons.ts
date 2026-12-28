/**
 * The icons of the editor on the home page, drawn on a square of 24 pixels
 */
const icons = {
  text: '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>',
  label:
    '<path d="M4 4h10l6 6a2 2 0 0 1 0 3l-7 7a2 2 0 0 1-3 0l-6-6z"/><path d="M9 9h.01"/>',
  image:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8.500 9.500h.01M4 18l5.500-5 3.500 3 3-2.500 4.500 4"/>',
  shape: '<rect x="4" y="4" width="16" height="16" rx="3"/>',
  shown:
    '<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  hidden:
    '<path d="M4 4l16 16M10 5.200A10 10 0 0 1 12 5c6.500 0 10 7 10 7a17 17 0 0 1-3 3.900M6.500 6.600A16 16 0 0 0 2 12s3.500 7 10 7a10 10 0 0 0 5-1.400"/>',
  bold: '<path d="M7 5h6a3.500 3.500 0 0 1 0 7H7zM7 12h7a3.500 3.500 0 0 1 0 7H7z"/>',
  italic: '<path d="M10 5h7M7 19h7M14 5l-4 14"/>',
  underline: '<path d="M7 4v7a5 5 0 0 0 10 0V4M5 20h14"/>',
  strikethrough:
    '<path d="M4 12h16M16.500 8A4 3.500 0 0 0 12.500 5h-1A3.500 3.500 0 0 0 8 8.500c0 1.500 1 2.500 2.500 3.500M7.500 16a4 3.500 0 0 0 4 3h1a3.500 3.500 0 0 0 3.500-3.500c0-1.500-1-2.500-2-3.500"/>',
  crop: '<path d="M6 2v14a2 2 0 0 0 2 2h14M2 6h14a2 2 0 0 1 2 2v14"/>',
  gray: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
  flip: '<path d="M12 3v18M8 7L3 17h5zM16 7l5 10h-5z"/>',
  back: '<path d="M5 20h14M12 4v11M7 11l5 5 5-5"/>',
  backward: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  forward: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  front: '<path d="M5 4h14M12 20V9M7 13l5-5 5 5"/>',
  duplicate:
    '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  delete:
    '<path d="M4 7h16M9 7V4h6v3M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M10 11v6M14 11v6"/>'
}

export type IconName = keyof typeof icons

export function getIcon(name: IconName) {
  return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
}

/**
 * Returns the icon of a layer
 *
 * @param type The type of the shape
 */
export function getLayerIcon(type: string) {
  return getIcon(
    type === 'text' || type === 'label' || type === 'image' ? type : 'shape'
  )
}
