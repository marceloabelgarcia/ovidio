import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MasterContainer } from 'catalog/example/master/container'
import { example } from 'catalog/example/types'
import { Button } from './'
import { pressPort } from './port'

const click: TypePart = { name: 'click', type: 'released' }
export const released: TypePart = { name: 'released', type: [click] }

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new MasterContainer(example, port),
      [
        { child: Button, port: pressPort }
      ]
      , port)
  }
}
