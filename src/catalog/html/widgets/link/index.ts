import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { LinkContainer, linkContainer } from 'catalog/html/primitives'

export const linkPort = {
  input: { name: string, type: linkContainer.type }
} satisfies Port

export class Link extends Widget {
  constructor(port: Port = {}) {
    super(new LinkContainer(port), [], port)
  }
}
