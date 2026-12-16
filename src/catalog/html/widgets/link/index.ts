import { LinkContainer, href } from 'catalog/html/primitives/link'
import { Inner, innerPort } from 'catalog/html/widgets/inner'
import { string } from 'catalog/html/core/type-part'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export const linkPort = {
  input: { name: string, type: [href, ...innerPort.input.type] }
} satisfies Port

export class Link extends Widget {
  constructor(port: Port = {}) {
    super(new LinkContainer(port), [{ child: Inner, port: { input: noun(port) } }], port)
  }
}
