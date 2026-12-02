import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { LogContainer } from 'catalog/html/ux/display/log/container'

export class Log extends Widget {
  static classes = ['display', 'primitive']
  static accepts = ['signal']

  constructor(port: Port = {}) {
    super(new LogContainer(port), [], port)
  }
}
