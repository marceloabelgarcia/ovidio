import { RadioContainer } from 'catalog/html/core/primitives/radio'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Radio extends Widget {
  constructor(port: Port = {}) {
    super(new RadioContainer(port), [], port)
  }
}
