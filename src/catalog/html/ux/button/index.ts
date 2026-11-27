import { ButtonContainer } from './container'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Button extends Widget {
  constructor(port: Port = {}) {
    super(new ButtonContainer(port), [], port)
  }
}

export { ButtonContainer } from './container'
