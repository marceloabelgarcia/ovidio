import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Label } from './'

const label: TypePart = { name: 'Press', type: 'label' }

export class LabelExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port),
      [
        { child: Label, port: { input: label } }
      ]
      , port)
  }
}
