import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import primitive from 'catalog/html/core'

const icon: TypePart = { name: 'class', type: 'text-lg leading-none' }

export class Label extends Widget {
  constructor(port: Port = {}) {
    const part = noun(port)
    const look = part?.type === 'icon' ? [icon] : []
    const span: TypePart = { name: 'span', type: [...look, { name: 'text', type: part?.name ?? '' }] }
    super(new primitive.View({ ...port, input: { name: 'element', type: [span] } }), [], port)
  }
}
