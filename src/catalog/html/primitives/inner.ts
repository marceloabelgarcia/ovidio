import { HtmlContainer } from 'catalog/html/core/html-container'
import { className, element, h2, html, p, span, text } from 'catalog/html/core/type-part'
import { Mother } from 'core/mother'
import { Port, TypePart } from 'core/types'

export const innerElement = {
  name: element.name,
  type: [span, h2, p]
} satisfies TypePart

export const innerContainer = {
  name: 'inner-container',
  type: [innerElement, className, text, html]
} satisfies TypePart

export class InnerContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(innerContainer, port)
  }

  append(_child: Mother): void {}

  protected leaf(part: TypePart): void {
    const value = String(part.type)
    if (part.name === text.name) this.element.append(value)
    else if (part.name === html.name) this.element.insertAdjacentHTML('beforeend', value)
    else super.leaf(part)
  }
}
