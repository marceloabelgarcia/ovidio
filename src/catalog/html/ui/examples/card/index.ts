import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { DemoWritten } from './demo-written'
import { DemoWithShape } from './demo-shape'


export class CardDemo extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'shape', type: [
      { name: 'element', type: 'div' },
      { name: 'class', type: 'flex flex-row flex-wrap items-start gap-4 p-2 flex-1 border border-red-500' },
    ] }), [
      { child: DemoWritten, port: {} },
      { child: DemoWithShape, port: {} },
    ], port)
  }
}
