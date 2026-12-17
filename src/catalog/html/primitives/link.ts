import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { a, element, html, HtmlContainer, text } from 'catalog/html/core'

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

export class LinkContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(linkContainer, port)
  }
}
