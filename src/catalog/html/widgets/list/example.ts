import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { text } from 'catalog/html/core/type-part'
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

const title: TypePart = {
  name: 'title',
  type: 'List'
}

const description: TypePart = {
  name: 'description',
  type: 'Una lista de frutas.'
}

export class ListExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'list', type: [title, description] } }), [
      { child: List, port: examplePort },
    ], port)
  }
}
