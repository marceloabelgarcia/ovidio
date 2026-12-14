import { OptionsContainer } from 'catalog/html/core/primitives/options'
import { element, fieldset } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

export const radioElement = {
  name: element.name,
  type: [fieldset]
} satisfies TypePart

export const radioContainer = {
  name: 'radio-container',
  type: [radioElement]
} satisfies TypePart

export class Radio extends Widget {
  constructor(port: Port = {}) {
    super(new OptionsContainer(radioContainer, port), [], port)
  }
}
