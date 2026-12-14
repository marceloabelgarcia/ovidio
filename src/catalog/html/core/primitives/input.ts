import { HtmlContainer } from 'catalog/html/core/html-container'
import { numberType, passwordType, textType } from 'catalog/html/core/primitives/field'
import { element, input, string } from 'catalog/html/core/type-part'
import { Mother } from 'core/mother'
import { Port, TypePart } from 'core/types'

export const radioType = { name: 'radio', type: 'radio' } as const satisfies TypePart

export const inputElement = {
  name: element.name,
  type: [input]
} satisfies TypePart

export const inputType = {
  name: 'type',
  type: [textType, numberType, passwordType, radioType]
} as const satisfies TypePart

export const inputName = {
  name: 'name',
  type: string
} as const satisfies TypePart

export const inputValue = {
  name: 'value',
  type: string
} as const satisfies TypePart

export const inputContainer = {
  name: 'input-container',
  type: [inputElement, inputType, inputName, inputValue]
} satisfies TypePart

export class InputContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(inputContainer, port)
  }

  append(_child: Mother): void {}
}
