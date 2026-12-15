import { Port, Action, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ViewContainer } from 'catalog/html/primitives/view'
import { Button, HtmlButton, buttonPort, htmlButtonPort } from './'
import { released } from 'catalog/html/primitives/button'
import { BoxContainer, boxClass, flexRow } from 'catalog/html/containers/box'
import { relation } from 'catalog/html/core/type-part'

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

const examplePort: Port = {
  ...buttonPort,
  input: { ...buttonPort.input, type: 'Guardar' },
  relations: { ...relation, type: [nothingWhenReleased] }
}

const submitWhenReleased: TypePart = {
  name: order.name,
  type: [released]
}

const strongPort: Port = {
  ...htmlButtonPort,
  input: { ...htmlButtonPort.input, type: 'Hola <strong>mundo</strong>, <em>Guardar</em>' },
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
      { child: HtmlButton, port: strongPort },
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
