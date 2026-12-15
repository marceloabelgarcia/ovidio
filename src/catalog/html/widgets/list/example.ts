import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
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

export class ListExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: List, port: examplePort },
    ], port)
  }
}
