import { HtmlContainer } from 'catalog/html/core/html-container'
import { inputClass, inputName, inputValue, radioType } from 'catalog/html/core/primitives/field'
import { className, element, fieldset, text } from 'catalog/html/core/type-part'
import { Text } from 'catalog/html/widgets/text'
import { Breakdown } from 'core/breakdown'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { Input, inputType } from './'

export const radioElement = {
  name: element.name,
  type: [fieldset]
} as const satisfies TypePart

export const radioContainer = {
  name: 'radio-container',
  type: [radioElement]
} as const satisfies TypePart

export const label = {
  name: 'label',
  type: [{ name: className.name, type: 'label' }]
} as const satisfies TypePart

export const labelElement = {
  name: element.name,
  type: [label]
} as const satisfies TypePart

class RadioOption extends Widget {
  constructor(port: Port = {}) {
    const name = noun(port)?.name ?? ''
    const value = String(noun(port)?.type ?? '')
    super(new HtmlContainer(labelElement, port), [
      {
        child: Input,
        port: {
          input: {
            name,
            type: [
              { name: inputType.name, type: radioType.name },
              { name: inputClass.name, type: radioType.name },
              { name: inputName.name, type: name },
              { name: inputValue.name, type: value }
            ]
          },
          relations: port.relations
        }
      },
      { child: Text, port: { input: { name: text.name, type: value } } }
    ], port)
  }
}

export class Radio extends Breakdown {
  static leaf = RadioOption

  constructor(port: Port = {}) {
    const group = noun(port)
    const items = Array.isArray(group?.type) ? group.type : []
    const input = group && { name: group.name, type: items.map((item) => ({ name: group.name, type: item.type })) }
    super({ ...port, input }, new HtmlContainer(radioContainer, port))
  }
}
