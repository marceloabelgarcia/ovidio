import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
import { Text } from './'

const text: TypePart = { name: 'p', type: 'Hola mundo' }

export class TextExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port),
      [
        { child: Text, port: { input: text } }
      ]
      , port)
  }
}
