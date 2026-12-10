import { ToggleContainer } from 'catalog/html/core/primitives/toggle'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Toggle extends Widget {
  constructor(port: Port = {}) {
    super(new ToggleContainer(port), [], port)
  }
}
