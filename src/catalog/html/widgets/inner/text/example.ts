import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { element, h2, p, text } from 'catalog/html/core/type-part'
import { Text, textPort } from './'

const examplePort: Port = {
  ...textPort,
  input: {
    ...textPort.input,
    type: 'Hola mundo'
  }
}

const title: TypePart = {
  name: 'title',
  type: [{ name: element.name, type: h2.name }, { ...text, type: 'Text' }]
}

const description: TypePart = {
  name: 'description',
  type: [{ name: element.name, type: p.name }, { ...text, type: 'Una palabra de texto dentro de Inner.' }]
}

export class TextExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'text', type: [title, description] } }), [
      { child: Text, port: examplePort },
    ], port)
  }
}
