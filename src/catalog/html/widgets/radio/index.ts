import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { element, label, text } from 'catalog/html/core'
import { inputClass, inputName, inputValue, OptionsContainer, radioType, ViewContainer } from 'catalog/html/primitives'
import { fieldsetContainer } from 'catalog/html/widgets/fieldset'
import { Input, inputType } from 'catalog/html/widgets/input'
import { Phrase, phrasePort } from 'catalog/html/widgets/phrase'

export const labelElement = {
  name: element.name,
  type: [label]
} satisfies TypePart

export const labelContainer = {
  name: 'label-container',
  type: [labelElement]
} satisfies TypePart

class RadioOption extends Widget {
  constructor(port: Port = {}) {
    const field = noun(port)
    const name = field?.name ?? ''
    const choices = Array.isArray(field?.type) ? field.type : []
    const said = choices.filter((choice) => choice.name === text.name)
    super(new ViewContainer(labelContainer, port), [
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
      { child: Phrase, port: { ...phrasePort, input: { name, type: said } } }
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
