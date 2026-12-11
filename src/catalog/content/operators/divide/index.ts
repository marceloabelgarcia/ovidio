import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { DivideContainer } from 'catalog/content/core/primitives/divide'

export class Divide extends Widget {
  constructor(port: Port = {}) {
    super(new DivideContainer(port), [], port)
  }
}
