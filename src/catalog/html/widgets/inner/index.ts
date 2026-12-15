import { InnerContainer, innerContainer } from 'catalog/html/primitives/inner'
import { string } from 'catalog/html/core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export const innerPort = {
  input: { name: string, type: innerContainer.type }
} satisfies Port

export class Inner extends Widget {
  constructor(port: Port = {}) {
    super(new InnerContainer(port), [], port)
  }
}
