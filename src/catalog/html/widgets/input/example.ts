import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { element, h2, p, text } from 'catalog/html/core/type-part'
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

const title: TypePart = {
  name: 'title',
  type: [{ name: element.name, type: h2.name }, { ...text, type: 'Input' }]
}

const description: TypePart = {
  name: 'description',
  type: [{ name: element.name, type: p.name }, { ...text, type: 'Un campo numérico.' }]
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'input', type: [title, description] } }), [
      { child: Input, port: { ...examplePort, ...port } },
    ], port)
  }
}
