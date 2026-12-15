import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { Input, inputPort, inputType } from './'
import { numberType, placeholder } from 'catalog/html/primitives/field'

export const inputExamplePort = {
  trigger: inputPort.trigger
} satisfies Port

const examplePort: Port = {
  ...inputPort,
  input: {
    name: 'quantity',
    type: [
      { name: inputType.name, type: numberType.name },
      { name: placeholder.name, type: 'Cantidad' }
    ]
  }
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Input, port: { ...examplePort, ...port } },
    ], port)
  }
}
