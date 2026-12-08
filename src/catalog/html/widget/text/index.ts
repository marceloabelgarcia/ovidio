import primitive from 'catalog/html/core'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

export class Text extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port) as TypePart
    const tag: TypePart = { name: part.name, type: [{ name: 'text', type: part.type }] }
    super(new primitive.View({ ...port, input: { name: 'element', type: [tag] } }), [], port)
  }
}
