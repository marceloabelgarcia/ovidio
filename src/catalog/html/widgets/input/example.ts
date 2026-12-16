import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer, description, title } from 'catalog/html/containers/showcase'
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

export const inputPage: TypePart = {
  name: 'input',
  type: [
    { ...title, type: 'Input' },
    { ...description, type: 'Un campo numérico.' }
  ]
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Input, port: { ...examplePort, trigger: port.trigger } },
    ], port)
  }
}
