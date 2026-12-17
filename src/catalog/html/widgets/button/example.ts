import { relation } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { html, text } from 'catalog/html/core/type-part'
import { released } from 'catalog/html/primitives/button'
import { boxClass, BoxContainer, flexRow } from 'catalog/html/containers/box'
import { description, ExampleContainer, title } from 'catalog/html/containers/showcase'
import { Button, buttonPort } from './'

const submit: TypePart = {
  name: 'submit',
  type: 'submit'
}

const submitWhenReleased: TypePart = {
  ...submit,
  type: [released]
}

export const buttonExamplePort = {
  relations: { ...relation, type: [submit] }
} satisfies Port

const save: TypePart = {
  name: 'save',
  type: [{ ...text, type: 'Guardar' }]
}

const examplePort: Port = {
  ...buttonPort,
  input: save,
  relations: { ...buttonPort.relations, type: [submitWhenReleased] }
}

const greeting: TypePart = {
  name: 'greeting',
  type: [{ ...html, type: 'Hola <strong>mundo</strong>, <em>Guardar</em>' }]
}

const strongPort: Port = {
  ...buttonPort,
  input: greeting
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

export const buttonPage: TypePart = {
  name: 'button',
  type: [
    { ...title, type: [{ ...html, type: '<h2>Button</h2>' }] },
    { ...description, type: [{ ...html, type: '<p>Un botón con texto y otro con html.</p>' }] }
  ]
}

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Buttons, port: rowPort },
    ], port)
  }
}
