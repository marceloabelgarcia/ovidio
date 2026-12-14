import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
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
    super(new HtmlContainer({ name: 'element', type: [example] }, port), [
      { child: Html, port: examplePort },
    ], port)
  }
}
