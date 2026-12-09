import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import primitive from 'catalog/html/core'
import { Label } from 'catalog/html/widgets-legacy/label'

export class Button extends Widget {
  constructor(port: Port = {}) {
    super(new primitive.Button(port), [{ child: Label, port: { input: noun(port) } }], port)
  }
}
