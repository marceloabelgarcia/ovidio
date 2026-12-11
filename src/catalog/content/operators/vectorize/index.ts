import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { VectorizeContainer } from 'catalog/content/core/primitives/vectorize'

export class Vectorize extends Widget {
  constructor(port: Port = {}) {
    super(new VectorizeContainer(port), [], port)
  }
}
