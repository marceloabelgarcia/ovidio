import { Port, TypePart } from 'core/types'
import { element, HtmlContainer, label } from 'catalog/html/core'

export const labelElement = {
  name: element.name,
  type: [label]
} satisfies TypePart

export const labelContainer = {
  name: 'label-container',
  type: [labelElement]
} satisfies TypePart

export class LabelContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(labelContainer, port)
  }
}
