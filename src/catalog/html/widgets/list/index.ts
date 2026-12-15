import { ListContainer } from 'catalog/html/primitives/list'
import { Text } from 'catalog/html/widgets/text'
import { string, text } from 'catalog/html/core/type-part'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

export const listPort = {
  input: { name: string, type: [text] }
} satisfies Port

export class List extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const items = Array.isArray(part?.type) ? part.type : []
    super(new ListContainer(port), items.map((item) => ({ child: Text, port: { input: item } })), port)
  }
}
