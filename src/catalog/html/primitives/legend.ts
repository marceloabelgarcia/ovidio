import { Port, TypePart } from 'core/types'
import { element, html, HtmlContainer, legend, text } from 'catalog/html/core'

export const legendElement: TypePart = {
  name: element.name,
  type: [legend]
}

export const legendContainer: TypePart = {
  name: 'legend-container',
  type: [legendElement, text, html]
}

export class LegendContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(legendContainer, port)
  }
}
