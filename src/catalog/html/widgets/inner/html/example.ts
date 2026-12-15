import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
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
    super(new ExampleContainer(port), [
      { child: Html, port: examplePort },
    ], port)
  }
}
