import { InnerContainer, innerContainer } from 'catalog/html/primitives/inner'
import { string } from 'catalog/html/core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export { Text, textPort } from 'catalog/html/widgets/inner/text'
export { Html, htmlPort } from 'catalog/html/widgets/inner/html'

export const innerPort = {
  input: { name: string, type: innerContainer.type }
} satisfies Port

export class Inner extends Widget {
  constructor(port: Port = {}) {
    super(new InnerContainer(port), [], port)
  }
}
