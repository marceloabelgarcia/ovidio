import { noun } from 'core/resource'
import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ListContainer } from 'catalog/html/primitives/list'
import * as inner from 'catalog/html/widgets/inner'

export const listPort = {
  input: { name: string, type: [inner.textPort.input] }
} satisfies Port

export class List extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const items = Array.isArray(part?.type) ? part.type : []
    super(new ListContainer(port), items.map((item) => ({ child: inner.Inner, port: { input: item } })), port)
  }
}
