import primitive from 'catalog/html/core'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

export class Html extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port) as TypePart
    super(new primitive.View({ ...port, input: { name: part.name, type: [{ name: 'html', type: part.type }] } }), [], port)
  }
}
