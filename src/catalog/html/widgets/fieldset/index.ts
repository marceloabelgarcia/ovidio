import { FieldsetContainer } from 'catalog/html/primitives/fieldset'
import { LegendContainer } from 'catalog/html/primitives/legend'
import { changedWhenChange, set } from 'catalog/html/primitives/field'
import { string } from 'catalog/html/core/type-part'
import { Input, inputType } from 'catalog/html/widgets/input'
import { Text } from 'catalog/html/widgets/text'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export const fieldsetPort = {
  input: { name: string, type: string },
  relations: { name: 'relation', type: [changedWhenChange] },
  trigger: { name: 'trigger', type: [set] }
} satisfies Port

class Legend extends Widget {
  constructor(port: Port = {}) {
    super(new LegendContainer(port), [{ child: Text, port: { input: noun(port) } }], port)
  }
}

export class Fieldset extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const name = part?.name ?? ''
    const kind = typeof part?.type === 'string' ? [{ name: inputType.name, type: part.type }] : []
    super(new FieldsetContainer(port), [
      { child: Legend, port: { input: { name, type: name } } },
      { child: Input, port: { ...port, input: { name, type: kind } } },
    ], port)
  }
}
