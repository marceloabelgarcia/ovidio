import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { OutputContainer } from 'catalog/html/core/primitives/output'

export class Output extends Widget {
  constructor(port: Port = {}) {
    super(new OutputContainer(port), [], port)
  }
}
