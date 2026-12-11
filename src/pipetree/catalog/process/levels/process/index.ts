import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ProcessContainer } from '~/pipetree/catalog/process/core/primitives/process'

export class Process extends Widget {
  constructor(port: Port = {}) {
    super(new ProcessContainer(port), [], port)
  }
}
