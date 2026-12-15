import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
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
    super(new ExampleContainer(port), [
      { child: Text, port: examplePort },
    ], port)
  }
}
