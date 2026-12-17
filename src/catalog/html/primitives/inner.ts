import { Mother } from 'core/mother'
import { Port, TypePart } from 'core/types'
import { html, HtmlContainer, text } from 'catalog/html/core'

export const innerContainer = {
  name: 'inner-container',
  type: [text, html]
} satisfies TypePart

export class InnerContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(innerContainer, port)
  }

  append(_child: Mother): void {}

  protected create(_name: string): Node {
    return document.createDocumentFragment()
  }

  protected leaf(part: TypePart): void {
    const value = String(part.type)
    if (part.name === text.name) this.node.appendChild(document.createTextNode(value))
    else if (part.name === html.name) this.node.appendChild(this.parse(value))
  }

  protected parse(value: string): DocumentFragment {
    const template = document.createElement('template')
    template.innerHTML = value
    return template.content
  }
}
