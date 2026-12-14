import { HtmlContainer } from 'catalog/html/core/html-container'
import { element, fieldset } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'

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
