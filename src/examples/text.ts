import type Pikaso from 'pikaso'

export default function (editor: Pikaso) {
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
}
