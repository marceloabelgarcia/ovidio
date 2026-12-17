import { noun } from 'core/resource'
import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { text } from 'catalog/html/core/type-part'
import { FieldsetContainer } from 'catalog/html/primitives/fieldset'
import { LegendContainer } from 'catalog/html/primitives/legend'
import * as inner from 'catalog/html/widgets/inner'
import { Input, inputPort, inputType } from 'catalog/html/widgets/input'

export const fieldsetPort = {
  ...inputPort,
  input: { name: string, type: string }
} satisfies Port

class Legend extends Widget {
  constructor(port: Port = {}) {
    super(new LegendContainer(port), [{ child: inner.Inner, port: { input: noun(port) } }], port)
  }
}

export class Fieldset extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const name = part?.name ?? ''
    const kind = typeof part?.type === 'string' ? [{ name: inputType.name, type: part.type }] : []
    super(new FieldsetContainer(port), [
      { child: Legend, port: { input: { name, type: [{ ...text, type: name }] } } },
      { child: Input, port: { ...port, input: { name, type: kind } } },
    ], port)
  }
}
