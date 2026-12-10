import { InputContainer2 } from 'catalog/html/core/primitives/input'
import { input, string } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

const textType: TypePart = { name: 'text', type: 'text' }
const numberType: TypePart = { name: 'number', type: 'number' }

export const inputType: TypePart = { name: 'type', type: [textType, numberType] }
export const placeholder: TypePart = { name: 'placeholder', type: string }

const element: TypePart = { name: 'element', type: [input] }

export class Input extends Widget {
  constructor(port: Port = {}) {
    super(
      new InputContainer2(
        {
          name: 'input-container',
          type: [element, inputType, placeholder]
        },
        port), [], port)
  }
}
