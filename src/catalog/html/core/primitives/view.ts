import { HtmlContainer } from 'catalog/html/core/html-container'
import { div, span } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'



export const viewElement: TypePart = {
  name: 'element',
  type: [div, span]
}

const viewContainer: TypePart = {
  name: 'view-container',
  type: [viewElement]
}

export class ViewContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(viewContainer, port)
  }
}
