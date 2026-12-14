import { Port, Action, Trigger, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { div } from 'catalog/html/core/type-part'
import { Button, HtmlButton, released } from './'
import { BoxContainer, boxClass, flexRow } from 'catalog/html/containers/box'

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
  input: {
    name: 'user',
    type: 'Guardar'
  },
  relations: { name: 'relation', type: [nothingWhenReleased] }
}

const submitWhenReleased: TypePart = {
  name: order.name,
  type: [released]
}

const strongPort: Port = {
  input: {
    name: 'user',
    type: 'Hola <strong>mundo</strong>, <em>Guardar</em>'
  },
  relations: { name: 'relation', type: [submitWhenReleased] }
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
    super(new HtmlContainer({ name: 'element', type: [div] }, port), [
      { child: Buttons, port: rowPort },
    ], port)
  }
}
