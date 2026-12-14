import { InputContainer } from 'catalog/html/core/primitives/input'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Input extends Widget {
  constructor(port: Port = {}) {
    super(new InputContainer(port), [], port)
  }
}
