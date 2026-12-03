import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { WiringContainer } from 'catalog/example/wiring/container'

export class Wiring extends Widget {
  static classes = ['display', 'primitive']
  static accepts = ['signal']

  constructor(port: Port = {}) {
    super(new WiringContainer(port), [], port)
  }
}
