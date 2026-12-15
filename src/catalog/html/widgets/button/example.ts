import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { Button, buttonPort } from './'
import { released } from 'catalog/html/primitives/button'
import { BoxContainer, boxClass, flexRow } from 'catalog/html/containers/box'
import { element, h2, html, p, relation, text } from 'catalog/html/core/type-part'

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

const title: TypePart = {
  name: 'title',
  type: [{ name: element.name, type: h2.name }, { ...text, type: 'Button' }]
}

const description: TypePart = {
  name: 'description',
  type: [{ name: element.name, type: p.name }, { ...text, type: 'Un botón con texto y otro con html.' }]
}

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'button', type: [title, description] } }), [
      { child: Buttons, port: rowPort },
    ], port)
  }
}
