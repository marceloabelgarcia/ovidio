import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { Input, inputType } from './'
import { changedWhenChange, numberType, placeholder, set } from 'catalog/html/primitives/field'

export const load: Trigger = {
  name: 'load',
  type: 'load'
}

export const setWhenLoad: TypePart = {
  name: set.name,
  type: [load]
}

const examplePort: Port = {
  input: {
    name: 'quantity',
    type: [
      { name: inputType.name, type: numberType.name },
      { name: placeholder.name, type: 'Cantidad' }
    ]
  },
  relations: { name: 'relation', type: [changedWhenChange] },
  trigger: { name: 'trigger', type: [setWhenLoad] }
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Input, port: examplePort },
    ], port)
  }
}
