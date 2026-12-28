/**
 * The pages of the previous site. They were all behind a hash,
 * which never reaches a server, so the home page forwards them
 */
export const oldRoutes: Record<string, string> = {
  '/getting-started/pikaso': '/docs/',
  '/getting-started/installation': '/docs/installation/',
  '/getting-started/usage': '/docs/quick-start/',
  '/getting-started/configuration': '/docs/settings/',
  '/core/background': '/docs/board/',
  '/core/shapes': '/docs/shapes/',
  '/core/image': '/docs/images/',
  '/core/label': '/docs/text/',
  '/core/groups': '/docs/groups/',
  '/core/drawing': '/docs/drawing/',
  '/core/snap-grid': '/docs/snapping/',
  '/core/measurement-tag': '/docs/settings/',
  '/core/cropper': '/docs/cropping/',
  '/core/flip': '/docs/rotation/',
  '/core/rotation': '/docs/rotation/',
  '/core/history': '/docs/undo/',
  '/core/import-export': '/docs/json/',
  '/core/selection': '/docs/selection/',
  '/core/events': '/docs/events/',
  '/core/filters': '/docs/filters/',
  '/advanced/nodejs': '/docs/node/',
  '/advanced/create-custom-shapes': '/docs/custom-shapes/',
  '/advanced/create-custom-filters': '/docs/custom-filters/',
  '/tutorials': '/docs/images/',
  '/utilities': '/docs/utilities/',
  '/api': '/api/classes/Pikaso.html'
}
