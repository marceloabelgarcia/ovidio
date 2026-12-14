import { inputClass, inputName, inputValue, radioType } from 'catalog/html/core/primitives/field'
import { LabelContainer } from 'catalog/html/core/primitives/label'
import { OptionsContainer } from 'catalog/html/core/primitives/options'
import { element, fieldset, text } from 'catalog/html/core/type-part'
import { Input, inputType } from 'catalog/html/widgets/input'
import { Text } from 'catalog/html/widgets/text'
import { noun } from 'core/resource'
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

class RadioOption extends Widget {
  constructor(port: Port = {}) {
    const field = noun(port)
    const name = field?.name ?? ''
    const choices = Array.isArray(field?.type) ? field.type : []
    const said = choices.find((choice) => choice.name === text.name)?.type ?? ''
    super(new LabelContainer(port), [
      {
        child: Input,
        port: {
          input: {
            name,
            type: [
              { name: inputType.name, type: radioType.name },
              { name: inputClass.name, type: radioType.name },
              { name: inputName.name, type: name },
              ...choices
            ]
          }
        }
      },
      { child: Text, port: { input: { name: text.name, type: said } } }
    ], port)
  }
}

export class Radio extends Widget {
  constructor(port: Port = {}) {
    const field = noun(port)
    const name = field?.name ?? ''
    const options = Array.isArray(field?.type) ? field.type : []
    super(new OptionsContainer(radioContainer, port), options.map((option) => ({
      child: RadioOption,
      port: {
        input: {
          name,
          type: [
            { name: inputValue.name, type: option.name },
            { name: text.name, type: option.type }
          ]
        }
      }
    })), port)
  }
}
