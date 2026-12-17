import { relation, string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ButtonContainer, buttonContainer, released } from 'catalog/html/primitives'

export const buttonPort = {
  input: { name: string, type: buttonContainer.type },
  relations: { ...relation, type: [released] }
} satisfies Port

export class Button extends Widget {
  constructor(port: Port = {}) {
    super(new ButtonContainer(port), [], port)
  }
}
