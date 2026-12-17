import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { a, element, html, text } from 'catalog/html/core'
import { ViewContainer } from 'catalog/html/primitives'

export const linkElement = {
  name: element.name,
  type: [a]
} satisfies TypePart

export const href = {
  name: 'href',
  type: string
} satisfies TypePart

export const linkContainer = {
  name: 'link-container',
  type: [linkElement, href, text, html]
} satisfies TypePart

export const linkPort = {
  input: { name: string, type: linkContainer.type }
} satisfies Port

export class Link extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(linkContainer, port), [], port)
  }
}
