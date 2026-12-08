import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { DemoWritten } from './demo-written'
import { DemoWithShape } from './demo-shape'
import { buy, text, title } from './types'

const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-row flex-wrap items-start gap-4 p-2 flex-1 border border-red-500' },
] }

const cardByPosition: TypePart = { name: 'card', type: [title, text, buy] }

export class CardDemo extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [content] }), [
      { child: DemoWritten, port: { input: cardByPosition } },
      { child: DemoWithShape, port: { input: cardByPosition } },
    ], port)
  }
}
