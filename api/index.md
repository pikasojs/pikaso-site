# API reference

Every class, method, option and type of Pikaso, grouped by what it is for. To learn how to use them, start with the [guides](https://pikaso.app/docs/).

## Editor

- [Pikaso](https://pikaso.app/api/pikaso.md) `editor` The editor itself: load a photo or a design, undo, listen to events, and reach all other parts.
- [Settings and defaults](https://pikaso.app/api/settings.md) All options that you can pass to a new editor, with their types and defaults.
- [Events](https://pikaso.app/api/events.md) `editor.events` Listen to changes of the board, the shapes and the history, and see what each event brings.

## Shapes

- [Drawers](https://pikaso.app/api/drawers.md) Insert a shape with your code, or let people draw it. Each kind of shape has its own drawer in editor.shapes.
- [ShapeModel](https://pikaso.app/api/shape-model.md) What every shape on the board can do: change, animate, rotate, flip, hide, copy, delete and more.
- [TextModel](https://pikaso.app/api/text-model.md) A text on the board: change it, edit it in place and style a part of it.
- [LabelModel](https://pikaso.app/api/label-model.md) A text with a box behind it: change both, edit the text in place and style a part of it.
- [ImageModel](https://pikaso.app/api/image-model.md) A photo on the board: replace it, crop it, or let the user crop it.
- [Groups](https://pikaso.app/api/groups.md) `editor.board.groups` Put shapes into a group, take them out, find groups by name, and split or delete them.

## Editing

- [Selection](https://pikaso.app/api/selection.md) `editor.selection` Select shapes, read what is selected, and change all selected shapes at once.
- [History](https://pikaso.app/api/history.md) `editor.history` Undo, redo, jump to a step, and record your own changes as steps.
- [Filter](https://pikaso.app/api/filter.md) `editor.filters` Add filters to shapes and photos, and remove them. See the name and the options of each filter.
- [Cropper](https://pikaso.app/api/cropper.md) `editor.cropper` Crop the board with a free, fixed or round frame, and see all options of the frame.
- [Rotation and Flip](https://pikaso.app/api/rotation.md) `editor.rotation` Rotate the board with all of its shapes, and flip the board or some shapes.

## Board

- [Board](https://pikaso.app/api/board.md) `editor.board` The canvas: its size, its shapes and the Konva stage and layer below them.
- [Background](https://pikaso.app/api/background.md) `editor.board.background` The photo behind the shapes and the color on top of it.
- [Zoom](https://pikaso.app/api/zoom.md) `editor.zoom` Zoom and pan the board, or fit shapes into the view.
- [SnapGrid](https://pikaso.app/api/snap-grid.md) `editor.snapGrid` Snap shapes to each other while they are dragged, and style the guide lines.

## Saving

- [Export](https://pikaso.app/api/export.md) `editor.export` Turn the board into an image, a file or JSON.
- [JSON types](https://pikaso.app/api/json.md) The format of a saved design, from the background to the attributes of each shape.

## Helpers

- [Utility functions](https://pikaso.app/api/utilities.md) Functions for points, angles, images and text that you can use in your own shapes and tools.
- [Common types](https://pikaso.app/api/types.md) Small types that the other pages use, such as Point.

## All names

- [`Arrangement`](https://pikaso.app/api/shape-model.md)
- [`ArrowDrawer`](https://pikaso.app/api/drawers.md)
- [`ArrowModel`](https://pikaso.app/api/shape-model.md)
- [`Background`](https://pikaso.app/api/background.md)
- [`BackgroundOptions`](https://pikaso.app/api/background.md)
- [`BaseCropperOptions`](https://pikaso.app/api/cropper.md)
- [`BaseSettings`](https://pikaso.app/api/settings.md)
- [`BaseShapes`](https://pikaso.app/api/drawers.md)
- [`Board`](https://pikaso.app/api/board.md)
- [`CircleDrawer`](https://pikaso.app/api/drawers.md)
- [`CircleModel`](https://pikaso.app/api/shape-model.md)
- [`CircularCropperOptions`](https://pikaso.app/api/cropper.md)
- [`convertDegreeToRadian`](https://pikaso.app/api/utilities.md)
- [`convertHtmlToText`](https://pikaso.app/api/utilities.md)
- [`createImageFromUrl`](https://pikaso.app/api/utilities.md)
- [`CropOptions`](https://pikaso.app/api/cropper.md)
- [`Cropper`](https://pikaso.app/api/cropper.md)
- [`CropperOptions`](https://pikaso.app/api/cropper.md)
- [`DataPayload`](https://pikaso.app/api/events.md)
- [`defaultSettings`](https://pikaso.app/api/settings.md)
- [`defaultTransformerSettings`](https://pikaso.app/api/settings.md)
- [`Dimensions`](https://pikaso.app/api/types.md)
- [`DrawingOptions`](https://pikaso.app/api/drawers.md)
- [`DrawType`](https://pikaso.app/api/drawers.md)
- [`EllipseDrawer`](https://pikaso.app/api/drawers.md)
- [`EllipseModel`](https://pikaso.app/api/shape-model.md)
- [`EmptyPayload`](https://pikaso.app/api/events.md)
- [`EventListenerCallbackEvent`](https://pikaso.app/api/events.md)
- [`EventListenerNames`](https://pikaso.app/api/events.md)
- [`EventPayloads`](https://pikaso.app/api/events.md)
- [`Events`](https://pikaso.app/api/events.md)
- [`Export`](https://pikaso.app/api/export.md)
- [`ExportBlobConfig`](https://pikaso.app/api/export.md)
- [`ExportImageConfig`](https://pikaso.app/api/export.md)
- [`Filter`](https://pikaso.app/api/filter.md)
- [`FilterFunctions`](https://pikaso.app/api/filter.md)
- [`Filters`](https://pikaso.app/api/filter.md)
- [`Flip`](https://pikaso.app/api/rotation.md)
- [`getPointsDistance`](https://pikaso.app/api/utilities.md)
- [`getRotateCenterPoint`](https://pikaso.app/api/utilities.md)
- [`getRotatedPoint`](https://pikaso.app/api/utilities.md)
- [`Group`](https://pikaso.app/api/groups.md)
- [`GroupModel`](https://pikaso.app/api/groups.md)
- [`Groups`](https://pikaso.app/api/groups.md)
- [`GroupsManager`](https://pikaso.app/api/groups.md)
- [`GuideLine`](https://pikaso.app/api/snap-grid.md)
- [`History`](https://pikaso.app/api/history.md)
- [`HistoryAnimation`](https://pikaso.app/api/history.md)
- [`HistoryEventData`](https://pikaso.app/api/events.md)
- [`HistoryNode`](https://pikaso.app/api/history.md)
- [`HistorySnapshot`](https://pikaso.app/api/history.md)
- [`HistoryState`](https://pikaso.app/api/history.md)
- [`HistoryStep`](https://pikaso.app/api/history.md)
- [`IDrawableShape`](https://pikaso.app/api/drawers.md)
- [`IEmitter`](https://pikaso.app/api/events.md)
- [`ImageDrawer`](https://pikaso.app/api/drawers.md)
- [`ImageModel`](https://pikaso.app/api/image-model.md)
- [`imageToDataUrl`](https://pikaso.app/api/utilities.md)
- [`IShape`](https://pikaso.app/api/drawers.md)
- [`JsonBackgroundNode`](https://pikaso.app/api/json.md)
- [`JsonData`](https://pikaso.app/api/json.md)
- [`JsonNode`](https://pikaso.app/api/json.md)
- [`JsonShape`](https://pikaso.app/api/json.md)
- [`LabelConfig`](https://pikaso.app/api/label-model.md)
- [`LabelDrawer`](https://pikaso.app/api/drawers.md)
- [`LabelModel`](https://pikaso.app/api/label-model.md)
- [`LineDrawer`](https://pikaso.app/api/drawers.md)
- [`LineModel`](https://pikaso.app/api/shape-model.md)
- [`LineStops`](https://pikaso.app/api/snap-grid.md)
- [`ListenerCallback`](https://pikaso.app/api/events.md)
- [`LoadOptions`](https://pikaso.app/api/pikaso.md)
- [`mergeSettings`](https://pikaso.app/api/utilities.md)
- [`NODE_DELETED_ATTRIBUTE`](https://pikaso.app/api/utilities.md)
- [`NODE_FILTERS_ATTRIBUTE`](https://pikaso.app/api/utilities.md)
- [`NODE_OVERLAY_ATTRIBUTE`](https://pikaso.app/api/utilities.md)
- [`Nullable`](https://pikaso.app/api/types.md)
- [`omit`](https://pikaso.app/api/utilities.md)
- [`Orientation`](https://pikaso.app/api/snap-grid.md)
- [`PencilDrawer`](https://pikaso.app/api/drawers.md)
- [`Pikaso`](https://pikaso.app/api/pikaso.md)
- [`Point`](https://pikaso.app/api/types.md)
- [`PolygonDrawer`](https://pikaso.app/api/drawers.md)
- [`PolygonModel`](https://pikaso.app/api/shape-model.md)
- [`PreparedJson`](https://pikaso.app/api/json.md)
- [`RectangleCropperOptions`](https://pikaso.app/api/cropper.md)
- [`RectDrawer`](https://pikaso.app/api/drawers.md)
- [`RectModel`](https://pikaso.app/api/shape-model.md)
- [`RegisterShapesFn`](https://pikaso.app/api/pikaso.md)
- [`rotateAroundCenter`](https://pikaso.app/api/utilities.md)
- [`Rotation`](https://pikaso.app/api/rotation.md)
- [`SelectedTextStyle`](https://pikaso.app/api/text-model.md)
- [`Selection`](https://pikaso.app/api/selection.md)
- [`Settings`](https://pikaso.app/api/settings.md)
- [`ShapeConfig`](https://pikaso.app/api/shape-model.md)
- [`ShapeDrawer`](https://pikaso.app/api/drawers.md)
- [`ShapeModel`](https://pikaso.app/api/shape-model.md)
- [`ShapesDataPayload`](https://pikaso.app/api/events.md)
- [`ShapesPayload`](https://pikaso.app/api/events.md)
- [`SnapGrid`](https://pikaso.app/api/snap-grid.md)
- [`SubscribedEvents`](https://pikaso.app/api/events.md)
- [`SvgDrawer`](https://pikaso.app/api/drawers.md)
- [`SvgModel`](https://pikaso.app/api/shape-model.md)
- [`Tag`](https://pikaso.app/api/drawers.md)
- [`TemplateValues`](https://pikaso.app/api/pikaso.md)
- [`TextConfig`](https://pikaso.app/api/text-model.md)
- [`TextDrawer`](https://pikaso.app/api/drawers.md)
- [`TextModel`](https://pikaso.app/api/text-model.md)
- [`TextPart`](https://pikaso.app/api/text-model.md)
- [`TextRange`](https://pikaso.app/api/text-model.md)
- [`TextSelection`](https://pikaso.app/api/text-model.md)
- [`TextStyle`](https://pikaso.app/api/text-model.md)
- [`TextStyleName`](https://pikaso.app/api/text-model.md)
- [`TriangleConfig`](https://pikaso.app/api/drawers.md)
- [`TriangleDrawer`](https://pikaso.app/api/drawers.md)
- [`TriangleModel`](https://pikaso.app/api/shape-model.md)
- [`UnknownObject`](https://pikaso.app/api/types.md)
- [`Zoom`](https://pikaso.app/api/zoom.md)
- [`ZoomView`](https://pikaso.app/api/zoom.md)
