# Pikaso

> Pikaso is a free TypeScript library that gives your users a real canvas: text, photos, cropping, layers, snapping, undo, templates and export.

Install it with `npm install pikaso konva`. It is built on Konva, written in TypeScript and has the MIT license. These pages are about version 4.

Coding agents can install a skill for it with `npx skills add pikasojs/pikaso`, or read the same text in [For agents](https://pikaso.app/docs/agents.md).

## Docs

- [Introduction](https://pikaso.app/docs/index.md): Pikaso is a TypeScript library that puts a design editor in your app. See what it does, what it leaves to you, and where to start.
- [For agents](https://pikaso.app/docs/agents.md): Everything a coding agent needs to build with Pikaso 4 - how to start, a finished starter editor, the usual mistakes and the guides.
- [Agent skill and prompts](https://pikaso.app/docs/ai.md): Teach your coding agent Pikaso 4 with one command, or copy a prompt for an editor, a cropper, templates and more.
- [Board and background](https://pikaso.app/docs/board.md): Set the color or the photo behind a design, choose how the photo fits, and find, measure and empty the board.
- [Cropping](https://pikaso.app/docs/cropping.md): Crop the whole board or one photo, with a free, fixed or round frame, zoom, guides and your own ratios.
- [Custom filters](https://pikaso.app/docs/custom-filters.md): Write a function that changes the pixels of a photo and use it like a built-in filter.
- [Custom shapes](https://pikaso.app/docs/custom-shapes.md): Add your own kind of shape that people can draw, edit, save and undo like the built-in ones.
- [Drawing](https://pikaso.app/docs/drawing.md): Let people draw freehand, or draw rectangles, circles, lines and arrows with the mouse or a finger.
- [Events](https://pikaso.app/docs/events.md): Listen to changes of the board, the selection, shapes, text and the history, with typed content for each event.
- [Export images](https://pikaso.app/docs/export.md): Export the board as PNG, JPEG or WebP in any resolution, upload it, download it or put it in a PDF.
- [Filters](https://pikaso.app/docs/filters.md): Blur, brighten, gray out or tint photos and shapes with 20 filters, CSS filters or your own function.
- [Frameworks](https://pikaso.app/docs/frameworks.md): Use Pikaso with React, Vue, Svelte or plain JavaScript, and load it safely in an app that renders on the server.
- [Groups](https://pikaso.app/docs/groups.md): Keep shapes together so they move and resize as one, open a group to edit one part, and clip it to a frame.
- [Images](https://pikaso.app/docs/images.md): Insert photos from a URL or a file, crop them without losing the hidden part, round their corners and replace them.
- [Installation](https://pikaso.app/docs/installation.md): Install Pikaso and Konva with npm, yarn or pnpm, or load one file from a script tag.
- [Save and load](https://pikaso.app/docs/json.md): Save a design as JSON, load it again, control where its images come from, and see what the JSON contains.
- [Labels](https://pikaso.app/docs/labels.md): Texts with a box behind them, for price tags, buttons and speech bubbles. The box grows with the text and can have a pointer.
- [Layers](https://pikaso.app/docs/layers.md): Bring shapes to the front or send them to the back, understand how groups and the background fit in, and build a layers panel.
- [Node](https://pikaso.app/docs/node.md): Draw designs, fill templates and export images on a server with the same code as in the browser.
- [Quick start](https://pikaso.app/docs/quick-start.md): Build a small editor with a toolbar, undo, saving and a download, step by step.
- [Rotate and flip](https://pikaso.app/docs/rotation.md): Rotate one shape or the whole board, straighten a photo that isn't level, and flip shapes or everything at once.
- [Selection and keyboard](https://pikaso.app/docs/selection.md): Select shapes from your code or with the mouse, act on all of them at once, and see every keyboard shortcut.
- [Settings](https://pikaso.app/docs/settings.md): All settings of the editor with their defaults, from the size of the board to the look of the handles and the keyboard.
- [Shapes](https://pikaso.app/docs/shapes.md): Insert rectangles, circles, polygons, lines, arrows and SVG paths, and change, animate, copy, hide, lock and delete them.
- [Size tag](https://pikaso.app/docs/size-tag.md): Show the width and the height of a shape while people draw, select or resize it.
- [Snapping](https://pikaso.app/docs/snapping.md): Show guide lines while a shape is dragged and let it snap to the edges and centers of the others. With all options and limits.
- [Templates](https://pikaso.app/docs/templates.md): Make one design, give its texts and photos an id, and fill it with data to make as many images as you need.
- [Text](https://pikaso.app/docs/text.md): Add text that people can edit on the board, style a part of it, fit it into a box, and use web fonts.
- [Undo and redo](https://pikaso.app/docs/undo.md): Every change can be undone. Read the state for your buttons, and make your own changes part of the history.
- [Upgrade to version 4](https://pikaso.app/docs/upgrade.md): What changed between Pikaso 3 and 4, and what to do in your app.
- [Utilities](https://pikaso.app/docs/utilities.md): Small functions that Pikaso uses itself and exports for your own shapes and tools.
- [Zoom and pan](https://pikaso.app/docs/zoom.md): Zoom to a scale, around the pointer or to the selection, and move the view.

## API reference

- [API reference](https://pikaso.app/api/index.md): Every class, method, option and type of Pikaso, grouped by what it is for.
- [Background class](https://pikaso.app/api/background.md): The photo behind the shapes and the color on top of it.
- [Board class](https://pikaso.app/api/board.md): The canvas: its size, its shapes and the Konva stage and layer below them.
- [Cropper class](https://pikaso.app/api/cropper.md): Crop the board with a free, fixed or round frame, and see all options of the frame.
- [Drawers](https://pikaso.app/api/drawers.md): Insert a shape with your code, or let people draw it. Each kind of shape has its own drawer in editor.shapes.
- [Events class](https://pikaso.app/api/events.md): Listen to changes of the board, the shapes and the history, and see what each event brings.
- [Export class](https://pikaso.app/api/export.md): Turn the board into an image, a file or JSON.
- [Filter class](https://pikaso.app/api/filter.md): Add filters to shapes and photos, and remove them. See the name and the options of each filter.
- [Groups class](https://pikaso.app/api/groups.md): Put shapes into a group, take them out, find groups by name, and split or delete them.
- [History class](https://pikaso.app/api/history.md): Undo, redo, jump to a step, and record your own changes as steps.
- [ImageModel class](https://pikaso.app/api/image-model.md): A photo on the board: replace it, crop it, or let the user crop it.
- [JSON types](https://pikaso.app/api/json.md): The format of a saved design, from the background to the attributes of each shape.
- [LabelModel class](https://pikaso.app/api/label-model.md): A text with a box behind it: change both, edit the text in place and style a part of it.
- [Pikaso class](https://pikaso.app/api/pikaso.md): The editor itself: load a photo or a design, undo, listen to events, and reach all other parts.
- [Rotation and Flip classes](https://pikaso.app/api/rotation.md): Rotate the board with all of its shapes, and flip the board or some shapes.
- [Selection class](https://pikaso.app/api/selection.md): Select shapes, read what is selected, and change all selected shapes at once.
- [Settings and defaults](https://pikaso.app/api/settings.md): All options that you can pass to a new editor, with their types and defaults.
- [ShapeModel class](https://pikaso.app/api/shape-model.md): What every shape on the board can do: change, animate, rotate, flip, hide, copy, delete and more.
- [SnapGrid class](https://pikaso.app/api/snap-grid.md): Snap shapes to each other while they are dragged, and style the guide lines.
- [TextModel class](https://pikaso.app/api/text-model.md): A text on the board: change it, edit it in place and style a part of it.
- [Common types](https://pikaso.app/api/types.md): Small types that the other pages use, such as Point.
- [Utility functions](https://pikaso.app/api/utilities.md): Functions for points, angles, images and text that you can use in your own shapes and tools.
- [Zoom class](https://pikaso.app/api/zoom.md): Zoom and pan the board, or fit shapes into the view.

## More

- [All pages in one file](https://pikaso.app/llms-full.txt)
- [Source code](https://github.com/pikasojs/pikaso)
