import { Port, Action, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { Button, buttonPort } from './'
import { released } from 'catalog/html/primitives/button'
import { BoxContainer, boxClass, flexRow } from 'catalog/html/containers/box'
import { html, relation, text } from 'catalog/html/core/type-part'

const submit: Action = {
  verb: 'submit',
  actor: 'system',
  progress: 'submitting',
  finished: 'submitted',
}

export const order: Trigger = {
  name: submit.verb,
  type: submit.verb
}

export const nothing: Trigger = {
  name: 'nothing',
  type: 'nothing'
}

const nothingWhenReleased: TypePart = {
  name: nothing.name,
  type: [released]
}

const save: TypePart = {
  name: 'save',
  type: [{ ...text, type: 'Guardar' }]
}

const examplePort: Port = {
  ...buttonPort,
  input: save,
  relations: { ...relation, type: [nothingWhenReleased] }
}

const submitWhenReleased: TypePart = {
  name: order.name,
  type: [released]
}

const greeting: TypePart = {
  name: 'greeting',
  type: [{ ...html, type: 'Hola <strong>mundo</strong>, <em>Guardar</em>' }]
}

const strongPort: Port = {
  ...buttonPort,
  input: greeting,
  relations: { ...relation, type: [submitWhenReleased] }
}

const row: TypePart = {
  name: boxClass.name,
  type: flexRow.name
}

const rowPort: Port = {
  input: { name: 'box', type: [row] }
}

class Buttons extends Widget {
  constructor(port: Port = {}) {
    super(new BoxContainer(port), [
      { child: Button, port: examplePort },
      { child: Button, port: strongPort },
    ], port)
  }
}

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(port), [
      { child: Buttons, port: rowPort },
    ], port)
  }
}
