import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/core/primitives/view'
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
    super(new ViewContainer(port), [
      { child: Text, port: examplePort },
    ], port)
  }
}
