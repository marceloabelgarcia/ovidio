import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer } from 'catalog/html/containers/showcase'
import { html, text } from 'catalog/html/core/type-part'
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

export class InnerExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: TextExample },
      { child: HtmlExample },
      { child: Inner, port: examplePort },
    ], port)
  }
}
