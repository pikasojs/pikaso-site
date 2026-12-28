# Text

A `text` is only letters. A [`label`](https://pikaso.app/docs/labels.md) is a text with a box behind it, which grows with the text. Everything on this page works for both.

Double-click the title and type, or select a few letters and press Cmd+B or Ctrl+B.

```ts
const title = editor.shapes.text.insert({
  text: 'Open house Sunday',
  x: 40,
  y: 40,
  width: 420,
  fontSize: 64,
  fontFamily: 'Gabarito',
  fill: '#2a033a'
})

title.toggleStyle('bold', { start: 0, end: 10 })
title.updateStyle({ fill: '#ff6545' }, { start: 11, end: 17 })

editor.shapes.label.insert({
  container: { x: 40, y: 210 },
  tag: { fill: '#ffd23f', cornerRadius: 10 },
  text: {
    text: '2 to 4 pm',
    fontSize: 30,
    padding: 14,
    fontFamily: 'Gabarito',
    fontStyle: '700',
    fill: '#2a033a'
  }
})
```

## The options

| Option                       | Default  |                                                                                 |
| ---------------------------- | -------- | ------------------------------------------------------------------------------- |
| `text`                       |          | The letters. `\n` starts a new line                                             |
| `fontSize`                   | `12`     | In pixels of the board                                                          |
| `fontFamily`                 | `Arial`  | The name of the [font](#web-fonts)                                              |
| `fontStyle`                  | `normal` | `bold`, `italic`, a weight such as `800`, or two of them, such as `italic bold` |
| `textDecoration`             |          | `underline`, `line-through`, or both                                            |
| `fill`                       | `black`  | The color                                                                       |
| `width`                      |          | The text wraps at this width. Without it, a line never wraps                    |
| `align`                      | `left`   | `center`, `right` or `justify`. Needs a `width` or several lines                |
| `lineHeight`                 | `1`      | A multiple of the font size                                                     |
| `letterSpacing`              | `0`      | In pixels                                                                       |
| `styles`                     |          | [Styles for parts](#style-a-part-of-a-text) of the text                         |
| `minFontSize`, `maxFontSize` |          | [Fit the text](#fit-a-text-into-its-box) into its box                           |

The options of [every shape](https://pikaso.app/docs/shapes.md), such as `x`, `rotation` and `shadowColor`, work too. All others are those of a Konva [Text](https://konvajs.org/api/Konva.Text.html).

## Change a text from your code

```ts
text.update({ text: 'Sold', fontSize: 80 })
```

A label has two parts, so it has a method for each:

```ts
label.updateText({ text: 'Sold' })
label.updateTag({ fill: '#ff6545' })
```

A new text drops the styles of the old one's parts, unless you pass new `styles`.

## Editing on the board

A double click or a double tap edits a text in its place. Enter starts a new line.

- **A click outside** saves it, as one step of the history.
- **Escape** brings back the old text.
- **No letters left?** Then the text is deleted. An undo brings it back.

| Keys                |                            |
| ------------------- | -------------------------- |
| Cmd+B, Cmd+I, Cmd+U | Bold, italic, underline    |
| Cmd+Shift+X         | Strikethrough              |
| Cmd+Z, Cmd+Shift+Z  | Undo and redo while typing |

On Windows and Linux it is Ctrl in place of Cmd.

### An "Add text" button

Insert a text and start editing it, so people can type at once:

```ts
const title = editor.shapes.text.insert({
  text: 'Your title',
  x: 60,
  y: 60,
  fontSize: 48
})

editor.selection.multi([title])
title.startEditing()
```

`stopEditing()` saves and closes it, and `isEditing` tells you whether it is open. The events are `text:editstart` and `text:editend`.

If your app has its own text editor, turn this one off with `text: { editable: false }` in the [settings](https://pikaso.app/docs/settings.md).

## Style a part of a text

`toggleStyle()` knows `bold`, `italic`, `underline` and `strikethrough`. `updateStyle()` also sets a color. Both take the part to change, counted in letters: `start` is the first letter, and `end` is the one after the last. Without a part, they change the whole text.

```ts
text.toggleStyle('bold', { start: 0, end: 10 })
text.updateStyle({ fill: '#ff6545' }, { start: 11, end: 17 })
```

A text can also start with styled parts:

```ts
editor.shapes.text.insert({
  text: 'Open house Sunday',
  fontSize: 40,
  styles: [{ start: 0, end: 10, fontStyle: 'bold' }]
})
```

A part can have its own `fontStyle`, `textDecoration` and `fill`. The font and its size are the same for the whole text.

### Your own style buttons

While a text is edited, both methods change the selected letters. The event `text:select` tells you which styles those letters have. Keep the button from taking the focus, or the edit ends.

```ts
const button = document.getElementById('bold') as HTMLButtonElement

button.addEventListener('mousedown', event => event.preventDefault())
button.addEventListener('click', () => text.toggleStyle('bold'))

editor.on('text:select', ({ data }) => {
  button.classList.toggle('active', data.style.bold)
})
```

## Resizing

The handles on the sides change the width, so the text wraps. The corners change the font size. The letters always stay sharp and never get stretched.

To stretch a text like a picture, turn that off:

```ts
text.config.keepScale = false
editor.selection.reselect()
```

## Fit a text into its box

With `maxFontSize`, the text gets the largest size that fits its `width` and `height`. It follows every change, and never breaks a word.

```ts
editor.shapes.text.insert({
  id: 'headline',
  text: 'Just listed',
  x: 40,
  y: 40,
  width: 640,
  height: 180,
  fontFamily: 'Gabarito',
  fontStyle: '800',
  fill: '#2a033a',
  maxFontSize: 120,
  minFontSize: 30
})
```

A text with only a `width` stays on its own lines. If you leave out `minFontSize`, it is half of `maxFontSize`. The `text` of a label has the same options.

This is what makes a [template](https://pikaso.app/docs/templates.md) work with both a short and a long name.

## Web fonts

Use the `font-family` of your CSS as `fontFamily`:

```css
@font-face {
  font-family: Gabarito;
  font-weight: 400 900;
  src: url(/fonts/gabarito.woff2) format('woff2');
}
```

A text can be inserted before its font has arrived. Pikaso measures and draws it again once the font is there. The page only has to know the font before the text is inserted, from its CSS or with `document.fonts.add()`.

Bold and italic parts need the bold and the italic of the font.

:::note
The JSON holds the name of the font, not the font. A page or a [server](https://pikaso.app/docs/node.md) that loads the design needs the same fonts.
:::
