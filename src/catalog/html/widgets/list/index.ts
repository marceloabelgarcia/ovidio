import { noun } from 'core/resource'
import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ListContainer } from 'catalog/html/primitives'
import { Phrase, phrasePort } from 'catalog/html/widgets/phrase'

export const listPort = {
  input: { name: string, type: [phrasePort.input] }
} satisfies Port

export class List extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const items = Array.isArray(part?.type) ? part.type : []
    super(new ListContainer(port), items.map((item) => ({ child: Phrase, port: { ...phrasePort, input: item } })), port)
  }
}
