import { Port, TypePart } from 'core/types'
import { className, element, h2, HtmlContainer, p, span } from 'catalog/html/core'

export const phraseElement = {
  name: element.name,
  type: [span, h2, p]
} satisfies TypePart

export const phraseContainer = {
  name: 'phrase-container',
  type: [phraseElement, className]
} satisfies TypePart

export class PhraseContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(phraseContainer, port)
  }
}
