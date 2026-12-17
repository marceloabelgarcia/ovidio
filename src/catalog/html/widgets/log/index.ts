import { trigger } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { LogContainer, show } from 'catalog/html/primitives/log'

export const logPort = {
  trigger: { ...trigger, type: [show] }
} satisfies Port

export class Log extends Widget {
  constructor(port: Port = {}) {
    super(new LogContainer(port), [], port)
  }
}
