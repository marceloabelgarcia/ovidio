import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Text } from './'

const text: TypePart = { name: 'p', type: 'Hola mundo' }

export class TextExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port),
      [
        { child: Text, port: { input: text } }
      ]
      , port)
  }
}
