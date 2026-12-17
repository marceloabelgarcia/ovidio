import { Port, TypePart } from 'core/types'
import { div, element, HtmlContainer } from 'catalog/html/core'



export const viewElement = {
  name: element.name,
  type: [div]
} satisfies TypePart

export const viewContainer = {
  name: 'view-container',
  type: [viewElement]
} satisfies TypePart

export class ViewContainer extends HtmlContainer {
  constructor(place: TypePart, port: Port = {}) {
    super(place, port)
  }
}
