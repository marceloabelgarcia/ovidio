import { inputClass, inputName, inputValue, radioType } from 'catalog/html/core/primitives/field'
import { LabelContainer } from 'catalog/html/core/primitives/label'
import { text } from 'catalog/html/core/type-part'
import { Input, inputType } from 'catalog/html/widgets/input'
import { Text } from 'catalog/html/widgets/text'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export class Radio extends Widget {
  constructor(port: Port = {}) {
    const field = noun(port)
    const name = field?.name ?? ''
    const choices = Array.isArray(field?.type) ? field.type : []
    const value = choices.find((choice) => choice.name === inputValue.name)?.type ?? ''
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
          },
          relations: port.relations
        }
      },
      { child: Text, port: { input: { name: text.name, type: value } } }
    ], port)
  }
}
