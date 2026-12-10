import { FieldContainer } from 'catalog/html/core/primitives/field'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Input extends Widget {
  constructor(port: Port = {}) {
    super(new FieldContainer(port), [], port)
  }
}
