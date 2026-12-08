import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { actions, sensing } from 'catalog/html/core/types'
import { Button } from 'catalog/html/widget/button'
import { Input } from 'catalog/html/widget/input'
import { MasterContainer } from 'catalog/example/master/container'
import { name } from 'catalog/example/types'

const content: TypePart = { name: 'div', type: [
  { name: 'class', type: 'flex flex-col items-start gap-2 p-2 flex-1 border border-red-500' },
] }

const press: TypePart = { name: 'Press', type: 'label' }

export class TellExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [content] }), [
      { child: Button, port: sensing({ input: press }, actions.click) },
      { child: Input, port: { input: name } },
    ], port)
  }
}
