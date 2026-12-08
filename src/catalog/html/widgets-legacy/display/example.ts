import { TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Display } from './'
import { Port } from './types'

const world: TypePart = { name: 'strong', type: [{ name: 'class', type: 'text-green-600' }, { name: 'text', type: 'mundo' }] }
const hello: TypePart = { name: 'span', type: [{ name: 'text', type: 'Hola ' }] }
const tail: TypePart = { name: 'span', type: [{ name: 'html', type: ', <em>rico</em>' }] }
const greeting: TypePart = { name: 'p', type: [{ name: 'element', type: [hello] }, { name: 'element', type: [world] }, { name: 'element', type: [tail] }] }
const card: TypePart = { name: 'div', type: [{ name: 'class', type: 'p-2 border border-blue-500' }, { name: 'element', type: [greeting] }] }

export class DisplayExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port),
      [
        { child: Display, port: { input: { name: 'element', type: [card] } } }
      ]
      , port)
  }
}
