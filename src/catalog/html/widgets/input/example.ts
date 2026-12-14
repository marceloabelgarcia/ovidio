import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { div } from 'catalog/html/core/type-part'
import { Input, inputType } from './'
import { changed, numberType, placeholder, set } from 'catalog/html/core/primitives/field'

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
  relations: { name: 'relation', type: [changed] },
  trigger: { name: 'trigger', type: [setWhenLoad] }
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [div] }, port), [
      { child: Input, port: examplePort },
    ], port)
  }
}
