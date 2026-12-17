import { noun } from 'core/resource'
import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { PhraseContainer, phraseContainer } from 'catalog/html/primitives'
import { Inner, innerPort } from 'catalog/html/widgets/inner'

export const phrasePort = {
  input: { name: string, type: [...phraseContainer.type, ...innerPort.input.type] }
} satisfies Port

export class Phrase extends Widget {
  constructor(port: Port = {}) {
    super(new PhraseContainer(port), [{ child: Inner, port: { input: noun(port) } }], port)
  }
}
