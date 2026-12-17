import { Port, TypePart } from 'core/types'
import { className, element, h2, html, HtmlContainer, p, span, text } from 'catalog/html/core'

export const phraseElement = {
  name: element.name,
  type: [span, h2, p]
} satisfies TypePart

export const phraseContainer = {
  name: 'phrase-container',
  type: [phraseElement, className, text, html]
} satisfies TypePart

export class PhraseContainer extends HtmlContainer {
  constructor(place: TypePart, port: Port = {}) {
    super(place, port)
  }
}
