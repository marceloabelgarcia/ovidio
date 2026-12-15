import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { element, h2, html, p, text } from 'catalog/html/core/type-part'
import { Inner, innerPort } from './'
import { TextExample } from 'catalog/html/widgets/inner/text/example'
import { HtmlExample } from 'catalog/html/widgets/inner/html/example'

const mixed: TypePart = {
  name: 'mixed',
  type: [
    { ...text, type: 'Hola ' },
    { ...html, type: '<em>inner</em>' }
  ]
}

const examplePort: Port = {
  ...innerPort,
  input: mixed
}

const title: TypePart = {
  name: 'title',
  type: [{ name: element.name, type: h2.name }, { ...text, type: 'Inner' }]
}

const description: TypePart = {
  name: 'description',
  type: [{ name: element.name, type: p.name }, { ...text, type: 'Texto y html juntos en un mismo lugar.' }]
}

export class InnerExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer({ ...port, input: { name: 'inner', type: [title, description] } }), [
      { child: TextExample },
      { child: HtmlExample },
      { child: Inner, port: examplePort },
    ], port)
  }
}
