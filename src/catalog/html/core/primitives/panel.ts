import { HtmlBreakdown } from 'catalog/html/core/html-container'
import { Port, TypePart } from 'core/types'

/** Panel genérico con host abierto + etiqueta. */
export class Panel extends HtmlBreakdown {
  constructor(label: string, className: string, port: Port = {}) {
    const div: TypePart = { name: 'div', type: [
      { name: 'class', type: className },
      { name: 'text', type: label },
    ] }
    super({ name: 'element', type: [div] }, port)
  }
}
