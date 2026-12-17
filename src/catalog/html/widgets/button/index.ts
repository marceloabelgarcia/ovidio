import { noun } from 'core/resource'
import { relation } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ButtonContainer, released } from 'catalog/html/primitives/button'
import { Inner, innerPort } from 'catalog/html/widgets/inner'

export const buttonPort = {
  ...innerPort,
  relations: { ...relation, type: [released] }
} satisfies Port

export class Button extends Widget {
  constructor(port: Port = {}) {
    super(new ButtonContainer(port), [{ child: Inner, port: { input: noun(port) } }], port)
  }
}
