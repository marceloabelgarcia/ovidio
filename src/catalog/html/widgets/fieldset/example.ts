import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { Breakdown } from 'core/breakdown'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { FieldsetContainer } from 'catalog/html/primitives/fieldset'
import { changed, set } from 'catalog/html/primitives/field'
import { number, string } from 'catalog/html/core/type-part'
import { Fieldset, fieldsetPort } from './'

const name: TypePart = { name: 'name', type: string }
const door: TypePart = { name: 'door', type: number }
const street: TypePart = { name: 'street', type: [name, door] }
const city: TypePart = { name: 'city', type: string }
const state: TypePart = { name: 'state', type: string }
const zip: TypePart = { name: 'zip', type: string }

const address: TypePart = {
  name: 'address',
  type: [street, city, state, zip]
}

const setWhenChanged: TypePart = {
  ...set, type: [changed]
}

const title: TypePart = {
  name: 'title',
  type: 'Fieldset'
}

const description: TypePart = {
  name: 'description',
  type: 'Campos con su leyenda.'
}

export class FieldsetExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'fieldset', type: [title, description] } }), [
      { child: Fieldset, port: { ...fieldsetPort, input: city } },
      { child: Fieldset, port: { ...fieldsetPort, input: door } },
      {
        child: Fieldset, port: {
          ...fieldsetPort, 
          input: door,
          trigger: { ...fieldsetPort.trigger, type: [setWhenChanged] }
        }
      },
    ], port)
  }
}

class EditableFieldset extends Breakdown {
  static place = FieldsetContainer
  static leaf = Fieldset
}

const breakdownTitle: TypePart = {
  name: 'title',
  type: 'Breakdown'
}

const breakdownDescription: TypePart = {
  name: 'description',
  type: 'Una dirección partida en un fieldset por cada parte.'
}

export class BreakdownExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'breakdown', type: [breakdownTitle, breakdownDescription] } }), [
      { child: EditableFieldset, port: { ...fieldsetPort, input: address } },
    ], port)
  }
}
