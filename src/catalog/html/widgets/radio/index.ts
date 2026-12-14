import { inputClass, inputName, inputValue, radioType } from 'catalog/html/core/primitives/field'
import { FieldsetContainer } from 'catalog/html/core/primitives/fieldset'
import { LabelContainer } from 'catalog/html/core/primitives/label'
import { text } from 'catalog/html/core/type-part'
import { Input, inputType } from 'catalog/html/widgets/input'
import { Text } from 'catalog/html/widgets/text'
import { Breakdown } from 'core/breakdown'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

class RadioOption extends Widget {
  constructor(port: Port = {}) {
    const name = noun(port)?.name ?? ''
    const value = String(noun(port)?.type ?? '')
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
  static place = FieldsetContainer
  static leaf = RadioOption

  constructor(port: Port = {}) {
    const group = noun(port)
    const input = group 
    super({ ...port, input })
  }
}
