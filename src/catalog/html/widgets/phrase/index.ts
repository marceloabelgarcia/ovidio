import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { className, element, h2, html, p, span, text } from 'catalog/html/core'
import { ViewContainer } from 'catalog/html/primitives'

export const phraseElement = {
  name: element.name,
  type: [span, h2, p]
} satisfies TypePart

export const phraseContainer = {
  name: 'phrase-container',
  type: [phraseElement, className, text, html]
} satisfies TypePart

export const phrasePort = {
  input: { name: string, type: phraseContainer.type }
} satisfies Port

export class Phrase extends Widget {
  constructor(port: Port = {}) {
    super(new ViewContainer(phraseContainer, port), [], port)
  }
}
