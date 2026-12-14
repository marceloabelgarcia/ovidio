import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { div } from 'catalog/html/core/type-part'
import { Text, textPort } from './'

const examplePort: Port = {
  ...textPort,
  input: {
    ...textPort.input,
    type: 'Hola mundo'
  }
}

export class TextExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [div] }, port), [
      { child: Text, port: examplePort },
    ], port)
  }
}
