import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { PhraseContainer, phraseContainer } from 'catalog/html/primitives'

export const phrasePort = {
  input: { name: string, type: phraseContainer.type }
} satisfies Port

export class Phrase extends Widget {
  constructor(port: Port = {}) {
    super(new PhraseContainer(phraseContainer, port), [], port)
  }
}
