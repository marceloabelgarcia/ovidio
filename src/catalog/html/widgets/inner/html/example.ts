import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { element, h2, p, text } from 'catalog/html/core/type-part'
import { Html, htmlPort } from './'

const examplePort: Port = {
  ...htmlPort,
  input: {
    ...htmlPort.input,
    type: 'Hola <strong>mundo</strong>, <em>rico</em>'
  }
}

const title: TypePart = {
  name: 'title',
  type: [{ name: element.name, type: h2.name }, { ...text, type: 'Html' }]
}

const description: TypePart = {
  name: 'description',
  type: [{ name: element.name, type: p.name }, { ...text, type: 'Un fragmento de html dentro de Inner.' }]
}

export class HtmlExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'html', type: [title, description] } }), [
      { child: Html, port: examplePort },
    ], port)
  }
}
