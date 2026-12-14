import { FieldContainer, fieldContainer, numberType, passwordType, radioType, textType } from 'catalog/html/core/primitives/field'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

export const inputType = {
  name: 'type',
  type: [textType, numberType, passwordType, radioType]
} as const satisfies TypePart

export const inputContainer = {
  name: 'input-container',
  type: [...fieldContainer.type, inputType]
} satisfies TypePart

export class Input extends Widget {
  constructor(port: Port = {}) {
    super(new FieldContainer(inputContainer, port), [], port)
  }
}
