import { Breakdown } from 'core/breakdown'
import { noun } from 'core/resource'
import { number, string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { text } from 'catalog/html/core'
import { changed, loaded, MockContainer, set, ViewContainer } from 'catalog/html/primitives'
import { description, ExampleContainer, title } from 'catalog/html/containers'
import { Fieldset, fieldsetContainer, fieldsetPort } from './'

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

const setWhenLoaded: TypePart = {
  ...set, type: [loaded]
}

export const fieldsetPage: TypePart = {
  name: 'fieldset',
  type: [
    { ...title, type: [{ ...text, type: 'Fieldset' }] },
    { ...description, type: [{ ...text, type: 'Campos con su leyenda.' }] }
  ]
}

export class FieldsetExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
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
  static leaf = Fieldset

  constructor(port: Port = {}) {
    super(port, new ViewContainer(fieldsetContainer, port))
  }
}

class LoadedFieldset extends Widget {
  constructor(port: Port = {}) {
    super(new MockContainer(port), [
      { child: EditableFieldset, port: { ...fieldsetPort, input: noun(port), trigger: { ...fieldsetPort.trigger, type: [setWhenLoaded] } } },
    ], port)
  }
}

export const breakdownPage: TypePart = {
  name: 'breakdown',
  type: [
    { ...title, type: [{ ...text, type: 'Breakdown' }] },
    { ...description, type: [{ ...text, type: 'Un mock carga la dirección entera y Breakdown la reparte en un fieldset por cada parte.' }] }
  ]
}

export class BreakdownExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: LoadedFieldset, port: { input: address } },
    ], port)
  }
}
