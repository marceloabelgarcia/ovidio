import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { LogContainer } from '~/pipetree/catalog/process/core/primitives/log'

export class Log extends Widget {
  constructor(port: Port = {}) {
    super(new LogContainer(port), [], port)
  }
}
