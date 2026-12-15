import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { element, h2, p, text } from 'catalog/html/core/type-part'
import { List, listPort } from './'

const fruits: TypePart = {
  name: 'fruits',
  type: [
    { name: 'apple', type: 'Manzana' },
    { name: 'pear', type: 'Pera' },
    { name: 'grape', type: 'Uva' }
  ]
}

const examplePort: Port = {
  ...listPort,
  input: fruits
}

const title: TypePart = {
  name: 'title',
  type: [{ name: element.name, type: h2.name }, { ...text, type: 'List' }]
}

const description: TypePart = {
  name: 'description',
  type: [{ name: element.name, type: p.name }, { ...text, type: 'Una lista de frutas.' }]
}

export class ListExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'list', type: [title, description] } }), [
      { child: List, port: examplePort },
    ], port)
  }
}
