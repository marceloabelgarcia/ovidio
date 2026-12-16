import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { ExampleContainer, description, title } from 'catalog/html/containers/showcase'
import { html, text } from 'catalog/html/core/type-part'
import { Inner, htmlPort, innerPort, textPort } from './'

const textExamplePort: Port = {
  ...textPort,
  input: {
    name: 'greeting',
    type: [{ ...text, type: 'Hola mundo' }]
  }
}




const htmlExamplePort: Port = {
  ...htmlPort,
  input: {
    name: 'greeting',
    type: [{ ...html, type: 'Hola <strong>mundo</strong>, <em>rico</em>' }]
  }
}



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

export const innerPage: TypePart = {
  name: 'inner',
  type: [
    { ...title, type: 'Inner' },
    { ...description, type: 'Texto y html juntos en un mismo lugar.' }
  ]
}

export class InnerExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Inner, port: textExamplePort },
      { child: Inner, port: htmlExamplePort },
      { child: Inner, port: examplePort },
    ], port)
  }
}
