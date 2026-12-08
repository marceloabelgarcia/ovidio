import { ButtonContainer } from 'catalog/html/core/primitives/button'
import { Text } from 'catalog/html/widgets/text'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Button extends Widget {
  constructor(port: Port = {}) {
    super(new ButtonContainer(port), [{ child: Text, port: { input: noun(port) } }], port)
  }
}
