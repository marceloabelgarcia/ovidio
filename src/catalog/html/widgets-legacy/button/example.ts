import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { example } from 'catalog/example/types'
import { Button } from './'
import { pressPort } from './port'

export class ButtonExample extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer({ name: 'element', type: [example] }, port),
      [
        { child: Button, port: pressPort }
      ]
      , port)
  }
}
