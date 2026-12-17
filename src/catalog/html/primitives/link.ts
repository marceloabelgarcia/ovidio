import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { a, element } from 'catalog/html/core/type-part'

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
  type: [linkElement, href]
} satisfies TypePart

export class LinkContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(linkContainer, port)
  }
}
