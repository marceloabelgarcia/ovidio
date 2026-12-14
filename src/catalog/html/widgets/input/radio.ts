import { HtmlContainer } from 'catalog/html/core/html-container'
import { inputClass, inputName, inputValue, radioType } from 'catalog/html/core/primitives/field'
import { className, element, fieldset, text } from 'catalog/html/core/type-part'
import { Text } from 'catalog/html/widgets/text'
import { Children } from 'core/mother'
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

const parts = (part?: TypePart): TypePart[] => (Array.isArray(part?.type) ? part.type : [])

const breakdown = (port: Port): Children =>
  parts(noun(port)).map((option) => ({
    child: RadioOption,
    port: { input: { name: noun(port)?.name ?? '', type: [option] }, relations: port.relations }
  }))

class RadioOption extends Widget {
  constructor(port: Port = {}) {
    const name = noun(port)?.name ?? ''
    const [option] = parts(noun(port))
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
              { name: inputValue.name, type: option?.name ?? '' }
            ]
          },
          relations: port.relations
        }
      },
      { child: Text, port: { input: { name: text.name, type: option?.type ?? '' } } }
    ], port)
  }
}

export class Radio2 extends Widget {
  constructor(port: Port = {}) {
    super(new HtmlContainer(radioContainer, port), breakdown(port), port)
  }
}
