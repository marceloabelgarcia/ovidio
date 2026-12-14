import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/core/primitives/view'
import { Html, htmlPort } from './'

const examplePort: Port = {
  ...htmlPort,
  input: {
    ...htmlPort.input,
    type: 'Hola <strong>mundo</strong>, <em>rico</em>'
  }
}

export class HtmlExample extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Html, port: examplePort },
    ], port)
  }
}
