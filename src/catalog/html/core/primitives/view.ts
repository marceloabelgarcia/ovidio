import { HtmlContainer } from 'catalog/html/core/html-container'
import { div, element, span } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'



export const viewElement = {
  name: element.name,
  type: [div, span]
} satisfies TypePart

export const viewContainer = {
  name: 'view-container',
  type: [viewElement]
} satisfies TypePart

export class ViewContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(viewContainer, port)
  }
}
