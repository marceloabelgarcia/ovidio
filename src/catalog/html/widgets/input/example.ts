import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { html } from 'catalog/html/core/type-part'
import { numberType, placeholder } from 'catalog/html/primitives/field'
import { description, ExampleContainer, title } from 'catalog/html/containers/showcase'
import { Input, inputPort, inputType } from './'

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
    { ...title, type: [{ ...html, type: '<h2>Input</h2>' }] },
    { ...description, type: [{ ...html, type: '<p>Un campo numérico.</p>' }] }
  ]
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Input, port: { ...examplePort, trigger: port.trigger } },
    ], port)
  }
}
