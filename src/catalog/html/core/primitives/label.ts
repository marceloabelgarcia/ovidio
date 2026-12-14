import { HtmlContainer } from 'catalog/html/core/html-container'
import { element, label } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'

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
