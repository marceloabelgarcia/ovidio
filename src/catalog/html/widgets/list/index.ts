import { ListContainer } from 'catalog/html/primitives/list'
import * as inner from 'catalog/html/widgets/inner'
import { string } from 'catalog/html/core/type-part'
import { noun } from 'core/resource'
import { Port } from 'core/types'
import { Widget } from 'core/widget'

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
