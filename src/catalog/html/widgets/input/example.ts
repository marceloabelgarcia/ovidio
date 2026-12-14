import { Port, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { Breakdown } from 'core/breakdown'
import { ViewContainer } from 'catalog/html/primitives/view'
import { FieldsetContainer } from 'catalog/html/primitives/fieldset'
import { string } from 'catalog/html/core/type-part'
import { Input, inputType } from './'
import { changed, numberType, placeholder, set } from 'catalog/html/primitives/field'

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

const name: TypePart = { name: 'name', type: string }
const door: TypePart = { name: 'door', type: 'number' }
const street: TypePart = { name: 'street', type: [name, door] }
const city: TypePart = { name: 'city', type: string }
const state: TypePart = { name: 'state', type: string }
const zip: TypePart = { name: 'zip', type: string }

const address: TypePart = {
  name: 'address',
  type: [street, city, state, zip]
}

class EditableFieldset extends Breakdown {
  static place = FieldsetContainer
  static leaf = Input
}

const addressPort: Port = {
  input: address,
  relations: { name: 'relation', type: [changed] }
}

export class InputExample extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Input, port: examplePort },
      { child: EditableFieldset, port: addressPort },
    ], port)
  }
}
