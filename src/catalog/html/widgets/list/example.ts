import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { text } from 'catalog/html/core'
import { description, ExampleContainer, title } from 'catalog/html/containers'
import { List, listPort } from './'

const fruits: TypePart = {
  name: 'fruits',
  type: [
    { name: 'apple', type: [{ ...text, type: 'Manzana' }] },
    { name: 'pear', type: [{ ...text, type: 'Pera' }] },
    { name: 'grape', type: [{ ...text, type: 'Uva' }] }
  ]
}

const examplePort: Port = {
  ...listPort,
  input: fruits
}

export const listPage: TypePart = {
  name: 'list',
  type: [
    { ...title, type: [{ ...text, type: 'List' }] },
    { ...description, type: [{ ...text, type: 'Una lista de frutas.' }] }
  ]
}

export class ListExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: List, port: examplePort },
    ], port)
  }
}
