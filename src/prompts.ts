const guide = `Use version 4 of Pikaso (npm install pikaso konva). Read https://pikaso.app/docs/agents.md before you write any code, and look at the result in a browser before you finish.`

const createPrompt = (title: string, task: string, end = guide) => ({
  title,
  text: `${task}\n\n${end}`
})

/**
 * What people copy and give to their coding agent
 */
export const prompts = {
  editor: createPrompt(
    'A design editor',
    'Add a design editor to my app with Pikaso. People add texts, photos and shapes to a design of 1080 × 1350 pixels, move and resize them, change their colors, reorder and hide them in a layers panel, undo and redo, and download a PNG. The design is saved by itself and is still there after a reload. Use the framework and the look of my app.'
  ),
  template: createPrompt(
    'Posts from a form',
    'Add a post maker to my app with Pikaso. Design one template of 1080 × 1350 pixels with a photo, a headline, a line of details and a price. A form next to it fills the template while people type, they can pick their own photo, and a button downloads the post as a PNG. A long headline must still fit. Use the framework and the look of my app.'
  ),
  crop: createPrompt(
    'A photo cropper',
    'Add a photo cropper to my app with Pikaso. People open a photo, choose a format (free, 1:1, 4:5, 9:16 or 16:9), move and resize the frame, apply or cancel the crop, undo it, and download the result in the full resolution of the photo. Use the framework and the look of my app.'
  ),
  filters: createPrompt(
    'Photo filters',
    'Add photo filters to my app with Pikaso. People open a photo, choose one of six looks from small previews of their own photo, change its strength with a slider, go back to the original, undo and redo, and download the result in the full resolution of the photo. One move of the slider is one undo. Use the framework and the look of my app.'
  ),
  labels: createPrompt(
    'Labels on a picture',
    'Let people put labels on a picture in my app with Pikaso: price tags, badges and speech bubbles. A button adds one, a double click edits its words, and a small panel changes the color of the box, the color of the text, the corners and the pointer. With undo and redo, and a button that downloads the picture. Use the framework and the look of my app.'
  ),
  data: createPrompt(
    'Save and open designs',
    'Let people save the designs they make with Pikaso in my app and open them again. Show a list of the saved designs with a small preview of each, and a way to rename, copy and delete them. Store uploaded photos next to the design instead of inside its JSON. If a design or a photo cannot be loaded, say so and keep the design that is open. Use the storage or the backend that my app already has.'
  ),
  server: createPrompt(
    'Images on a server',
    'Write a Node script that makes one image for each row of my data with Pikaso. Design one template of 1080 × 1350 pixels, fill it with the texts and the photo of each row, and save each one as a PNG. All images share the design, real fonts are used, and a long text must still fit.',
    'Use version 4 of Pikaso (npm install pikaso konva canvas). Read https://pikaso.app/docs/agents.md before you write any code, and look at the images before you finish.'
  ),
  upgrade: createPrompt(
    'Upgrade from version 3',
    'Upgrade my app from Pikaso 3 to version 4. Everything has to work and look like before. Tell me what behaves differently, and what you could not check.',
    'Install it with npm install pikaso@4 konva. Read https://pikaso.app/docs/agents.md and https://pikaso.app/docs/upgrade.md before you change any code, and try the app in a browser before you finish.'
  )
}

export type PromptName = keyof typeof prompts
