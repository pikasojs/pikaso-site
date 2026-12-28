export interface ApiPage {
  slug: string
  title: string
  description: string
  /** The guides about it, by the name of their file */
  guides?: string[]
  /** The exports of Pikaso on this page. A class at the start is the main one */
  names: string[]
  /** The classes in the table of the page */
  kinds?: string[]
}

/**
 * The pages of the API reference. Each export that has no page here is on the
 * last one, so nothing gets lost with a new version of Pikaso
 */
export const apiGroups: { label: string; pages: ApiPage[] }[] = [
  {
    label: 'Editor',
    pages: [
      {
        slug: 'pikaso',
        title: 'Pikaso class',
        description:
          'The editor itself: load a photo or a design, undo, listen to events, and reach all other parts.',
        guides: ['quick-start', 'json', 'templates'],
        names: ['Pikaso', 'LoadOptions', 'TemplateValues', 'RegisterShapesFn']
      },
      {
        slug: 'settings',
        title: 'Settings and defaults',
        description:
          'All options that you can pass to a new editor, with their types and defaults.',
        guides: ['settings'],
        names: [
          'Settings',
          'BaseSettings',
          'defaultSettings',
          'defaultTransformerSettings'
        ]
      },
      {
        slug: 'events',
        title: 'Events class',
        description:
          'Listen to changes of the board, the shapes and the history, and see what each event brings.',
        guides: ['events'],
        names: [
          'Events',
          'EventPayloads',
          'EventListenerNames',
          'ListenerCallback',
          'EventListenerCallbackEvent',
          'SubscribedEvents',
          'HistoryEventData',
          'EmptyPayload',
          'DataPayload',
          'ShapesPayload',
          'ShapesDataPayload',
          'IEmitter'
        ]
      }
    ]
  },
  {
    label: 'Shapes',
    pages: [
      {
        slug: 'drawers',
        title: 'Drawers',
        description:
          'Insert a shape with your code, or let people draw it. Each kind of shape has its own drawer in editor.shapes.',
        guides: ['shapes', 'drawing', 'custom-shapes'],
        names: [
          'ShapeDrawer',
          'ImageDrawer',
          'LabelDrawer',
          'Tag',
          'BaseShapes',
          'DrawType',
          'DrawingOptions',
          'TriangleConfig',
          'IDrawableShape',
          'IShape'
        ],
        kinds: [
          'TextDrawer',
          'LabelDrawer',
          'ImageDrawer',
          'RectDrawer',
          'CircleDrawer',
          'EllipseDrawer',
          'TriangleDrawer',
          'PolygonDrawer',
          'LineDrawer',
          'ArrowDrawer',
          'PencilDrawer',
          'SvgDrawer'
        ]
      },
      {
        slug: 'shape-model',
        title: 'ShapeModel class',
        description:
          'What every shape on the board can do: change, animate, rotate, flip, hide, copy, delete and more.',
        guides: ['shapes', 'layers', 'custom-shapes'],
        names: ['ShapeModel', 'ShapeConfig', 'Arrangement'],
        kinds: [
          'TextModel',
          'LabelModel',
          'ImageModel',
          'RectModel',
          'CircleModel',
          'EllipseModel',
          'TriangleModel',
          'PolygonModel',
          'LineModel',
          'ArrowModel',
          'SvgModel',
          'GroupModel'
        ]
      },
      {
        slug: 'text-model',
        title: 'TextModel class',
        description:
          'A text on the board: change it, edit it in place and style a part of it.',
        guides: ['text'],
        names: [
          'TextModel',
          'TextConfig',
          'TextStyle',
          'TextStyleName',
          'TextRange',
          'TextPart',
          'TextSelection',
          'SelectedTextStyle'
        ]
      },
      {
        slug: 'label-model',
        title: 'LabelModel class',
        description:
          'A text with a box behind it: change both, edit the text in place and style a part of it.',
        guides: ['labels'],
        names: ['LabelModel', 'LabelConfig']
      },
      {
        slug: 'image-model',
        title: 'ImageModel class',
        description:
          'A photo on the board: replace it, crop it, or let the user crop it.',
        guides: ['images', 'cropping'],
        names: ['ImageModel']
      },
      {
        slug: 'groups',
        title: 'Groups class',
        description:
          'Put shapes into a group, take them out, find groups by name, and split or delete them.',
        guides: ['groups'],
        names: ['Groups', 'GroupsManager', 'GroupModel', 'Group']
      }
    ]
  },
  {
    label: 'Editing',
    pages: [
      {
        slug: 'selection',
        title: 'Selection class',
        description:
          'Select shapes, read what is selected, and change all selected shapes at once.',
        guides: ['selection', 'layers'],
        names: ['Selection']
      },
      {
        slug: 'history',
        title: 'History class',
        description:
          'Undo, redo, jump to a step, and record your own changes as steps.',
        guides: ['undo'],
        names: [
          'History',
          'HistoryStep',
          'HistoryState',
          'HistorySnapshot',
          'HistoryNode',
          'HistoryAnimation'
        ]
      },
      {
        slug: 'filter',
        title: 'Filter class',
        description:
          'Add filters to shapes and photos, and remove them. See the name and the options of each filter.',
        guides: ['filters', 'custom-filters'],
        names: ['Filter', 'Filters', 'FilterFunctions']
      },
      {
        slug: 'cropper',
        title: 'Cropper class',
        description:
          'Crop the board with a free, fixed or round frame, and see all options of the frame.',
        guides: ['cropping'],
        names: [
          'Cropper',
          'CropperOptions',
          'BaseCropperOptions',
          'RectangleCropperOptions',
          'CircularCropperOptions',
          'CropOptions'
        ]
      },
      {
        slug: 'rotation',
        title: 'Rotation and Flip classes',
        description:
          'Rotate the board with all of its shapes, and flip the board or some shapes.',
        guides: ['rotation'],
        names: ['Rotation', 'Flip']
      }
    ]
  },
  {
    label: 'Board',
    pages: [
      {
        slug: 'board',
        title: 'Board class',
        description:
          'The canvas: its size, its shapes and the Konva stage and layer below them.',
        guides: ['board'],
        names: ['Board']
      },
      {
        slug: 'background',
        title: 'Background class',
        description: 'The photo behind the shapes and the color on top of it.',
        guides: ['board'],
        names: ['Background', 'BackgroundOptions']
      },
      {
        slug: 'zoom',
        title: 'Zoom class',
        description: 'Zoom and pan the board, or fit shapes into the view.',
        guides: ['zoom'],
        names: ['Zoom', 'ZoomView']
      },
      {
        slug: 'snap-grid',
        title: 'SnapGrid class',
        description:
          'Snap shapes to each other while they are dragged, and style the guide lines.',
        guides: ['snapping'],
        names: ['SnapGrid', 'GuideLine', 'LineStops', 'Orientation']
      }
    ]
  },
  {
    label: 'Saving',
    pages: [
      {
        slug: 'export',
        title: 'Export class',
        description: 'Turn the board into an image, a file or JSON.',
        guides: ['export', 'json'],
        names: ['Export', 'ExportImageConfig', 'ExportBlobConfig']
      },
      {
        slug: 'json',
        title: 'JSON types',
        description:
          'The format of a saved design, from the background to the attributes of each shape.',
        guides: ['json'],
        names: [
          'JsonData',
          'JsonShape',
          'JsonNode',
          'JsonBackgroundNode',
          'PreparedJson'
        ]
      }
    ]
  },
  {
    label: 'Helpers',
    pages: [
      {
        slug: 'utilities',
        title: 'Utility functions',
        description:
          'Functions for points, angles, images and text that you can use in your own shapes and tools.',
        guides: ['utilities'],
        names: [
          'createImageFromUrl',
          'imageToDataUrl',
          'getPointsDistance',
          'getRotatedPoint',
          'getRotateCenterPoint',
          'rotateAroundCenter',
          'convertDegreeToRadian',
          'convertHtmlToText',
          'mergeSettings',
          'omit',
          'NODE_DELETED_ATTRIBUTE',
          'NODE_FILTERS_ATTRIBUTE',
          'NODE_OVERLAY_ATTRIBUTE'
        ]
      },
      {
        slug: 'types',
        title: 'Common types',
        description: 'Small types that the other pages use, such as Point.',
        names: ['Point', 'Dimensions', 'Nullable', 'UnknownObject']
      }
    ]
  }
]
