import { noun } from 'core/resource'
import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { element, fieldset, html, legend, text } from 'catalog/html/core'
import { ViewContainer } from 'catalog/html/primitives'
import { Input, inputPort, inputType } from 'catalog/html/widgets/input'

export const fieldsetElement = {
  name: element.name,
  type: [fieldset]
} satisfies TypePart

export const fieldsetContainer = {
  name: 'fieldset-container',
  type: [fieldsetElement]
} satisfies TypePart

export const legendElement = {
  name: element.name,
  type: [legend]
} satisfies TypePart

export const legendContainer = {
  name: 'legend-container',
  type: [legendElement, text, html]
} satisfies TypePart

export const fieldsetPort = {
  ...inputPort,
  input: { name: string, type: string }
} satisfies Port

class Legend extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(legendContainer, port), [], port)
  }
}

export class Fieldset extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const name = part?.name ?? ''
    const kind = typeof part?.type === 'string' ? [{ name: inputType.name, type: part.type }] : []
    super(new ViewContainer(fieldsetContainer, port), [
      { child: Legend, port: { input: { name, type: [{ ...text, type: name }] } } },
      { child: Input, port: { ...port, input: { name, type: kind } } },
    ], port)
  }
}
