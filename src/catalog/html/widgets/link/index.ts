import { noun } from 'core/resource'
import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { href,LinkContainer } from 'catalog/html/primitives/link'
import { Inner, innerPort } from 'catalog/html/widgets/inner'

export const linkPort = {
  input: { name: string, type: [href, ...innerPort.input.type] }
} satisfies Port

export class Link extends Widget {
  constructor(port: Port = {}) {
    super(new LinkContainer(port), [{ child: Inner, port: { input: noun(port) } }], port)
  }
}
