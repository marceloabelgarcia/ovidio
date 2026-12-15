import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { Breakdown } from 'core/breakdown'
import { ViewContainer } from 'catalog/html/primitives/view'
import { FieldsetContainer } from 'catalog/html/primitives/fieldset'
import { changedWhenChange } from 'catalog/html/primitives/field'
import { string } from 'catalog/html/core/type-part'
import { Fieldset } from './'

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

const relations: TypePart = { name: 'relation', type: [changedWhenChange] }

export class FieldsetExample extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Fieldset, port: { input: city, relations } },
      { child: Fieldset, port: { input: door, relations } },
    ], port)
  }
}

class EditableFieldset extends Breakdown {
  static place = FieldsetContainer
  static leaf = Fieldset
}

export class BreakdownExample extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: EditableFieldset, port: { input: address, relations } },
    ], port)
  }
}
