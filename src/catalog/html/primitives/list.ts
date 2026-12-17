import { Mother } from 'core/mother'
import { Port, TypePart } from 'core/types'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { element, li, ul } from 'catalog/html/core/type-part'

export const listElement = {
  name: element.name,
  type: [ul]
} satisfies TypePart

export const listContainer = {
  name: 'list-container',
  type: [listElement]
} satisfies TypePart

export class ListContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(listContainer, port)
  }

  append(child: Mother): void {
    if (!(child instanceof HtmlContainer)) return
    const item = document.createElement(li.name)
    item.appendChild(child.element)
    this.element.appendChild(item)
  }
}
