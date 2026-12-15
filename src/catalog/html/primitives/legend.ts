import { HtmlContainer } from 'catalog/html/core/html-container'
import { element, legend } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'

export const legendElement: TypePart = {
  name: element.name,
  type: [legend]
}

export const legendContainer: TypePart = {
  name: 'legend-container',
  type: [legendElement]
}

export class LegendContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(legendContainer, port)
  }
}
