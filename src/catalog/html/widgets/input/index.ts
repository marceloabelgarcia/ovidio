import { FieldContainer, changed, fieldContainer, numberType, passwordType, radioType, set, textType } from 'catalog/html/primitives/field'
import { relation, string, trigger } from 'catalog/html/core/type-part'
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

export const inputPort = {
  input: { name: string, type: inputContainer.type },
  relations: { ...relation, type: [changed] },
  trigger: { ...trigger, type: [set] }
} satisfies Port

export class Input extends Widget {
  constructor(port: Port = {}) {
    super(new FieldContainer(inputContainer, port), [], port)
  }
}
