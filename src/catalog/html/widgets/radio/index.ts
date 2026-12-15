import { inputClass, inputName, inputValue, radioType } from 'catalog/html/primitives/field'
import { LabelContainer } from 'catalog/html/primitives/label'
import { OptionsContainer } from 'catalog/html/primitives/options'
import { fieldsetContainer } from 'catalog/html/primitives/fieldset'
import { text } from 'catalog/html/core/type-part'
import { Input, inputType } from 'catalog/html/widgets/input'
import { Text } from 'catalog/html/widgets/inner/text'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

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
    super(new OptionsContainer(fieldsetContainer, port), options.map((option) => ({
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
