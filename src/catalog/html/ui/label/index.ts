import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import primitive from 'catalog/html/core'

const icon: TypePart = { name: 'class', type: 'text-lg leading-none' }

export class Label extends Widget {
  static classes = ['display', 'primitive']
  static accepts = ['icon', 'label']

  constructor(port: Port = {}) {
    const part = noun(port)
    const look = part?.type === 'icon' ? [icon] : []
    super(new primitive.View({ ...port, input: { name: 'span', type: [...look, { name: 'text', type: part?.name ?? '' }] } }), [], port)
  }
}
