import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Button } from './'
import { pressPort } from './port'

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer({ name: 'element', type: [example] }, port),
      [
        { child: Button, port: pressPort }
      ]
      , port)
  }
}
