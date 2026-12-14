import { FieldContainer } from 'catalog/html/core/primitives/field'
import { InputContainer } from 'catalog/html/core/primitives/input'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Input extends Widget {
  constructor(port: Port = {}) {
    super(new FieldContainer(port), [], port)
  }
}




export class Input2 extends Widget {
  constructor(port: Port = {}) {
    super(new InputContainer(port), [], port)
  }
}



