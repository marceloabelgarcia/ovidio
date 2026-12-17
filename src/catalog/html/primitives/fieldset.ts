import { Port, TypePart } from 'core/types'
import { element, fieldset, HtmlContainer } from 'catalog/html/core'

export const fieldsetElement = {
  name: element.name,
  type: [fieldset]
} satisfies TypePart

export const fieldsetContainer = {
  name: 'fieldset-container',
  type: [fieldsetElement]
} satisfies TypePart

export class FieldsetContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(fieldsetContainer, port)
  }
}
