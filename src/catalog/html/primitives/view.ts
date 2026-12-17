import { Port, TypePart } from 'core/types'
import { div, element, HtmlContainer, span } from 'catalog/html/core'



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
