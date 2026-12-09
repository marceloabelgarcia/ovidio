import { HtmlBreakdown } from 'catalog/html/core/html-container'
import { Port, TypePart } from 'core/types'

const fieldset: TypePart = { name: 'fieldset', type: [
  { name: 'class', type: 'fieldset border border-base-300 border-green-500 rounded-box p-3' },
] }

/** <fieldset> con su <legend> = el name del TypePart. */
export class FieldsetContainer extends HtmlBreakdown {
  constructor(port: Port = {}) {
    super({ name: 'element', type: [fieldset] }, port)
  }
}
