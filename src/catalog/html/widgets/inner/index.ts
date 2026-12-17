import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { html, text } from 'catalog/html/core/type-part'
import { InnerContainer, innerContainer } from 'catalog/html/primitives/inner'

export const innerPort = {
  input: { name: string, type: innerContainer.type }
} satisfies Port

export const textPort = {
  input: { name: string, type: [text] }
} satisfies Port

export const htmlPort = {
  input: { name: string, type: [html] }
} satisfies Port

export class Inner extends Widget {
  constructor(port: Port = {}) {
    super(new InnerContainer(port), [], port)
  }
}
