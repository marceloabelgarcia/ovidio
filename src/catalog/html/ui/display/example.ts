import { TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Display } from './'
import { Port } from './types'

const world: TypePart = { name: 'strong', type: [{ name: 'class', type: 'text-green-600' }, { name: 'text', type: 'mundo' }] }
const greeting: TypePart = { name: 'p', type: [{ name: 'text', type: 'Hola ' }, world, { name: 'html', type: ', <em>rico</em>' }] }
const card: TypePart = { name: 'div', type: [{ name: 'class', type: 'p-2 border border-blue-500' }, greeting] }

export class DisplayExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port),
      [
        { child: Display, port: { input: card } }
      ]
      , port)
  }
}
