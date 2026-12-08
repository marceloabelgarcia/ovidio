import primitive from 'catalog/html/core'
import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'
import { Breakdown } from 'core/breakdown'
import type { Child } from 'core/mother'
import type { DisplayPort } from './types'

export class Display extends Breakdown {
  constructor(port: Port = {}) {
    const [tag] = noun(port)?.type as TypePart[]
    const parts = Array.isArray(tag.type) ? tag.type : []
    const own: TypePart = { name: tag.name, type: parts.filter((p) => p.name !== 'element') }
    const nested: TypePart = { name: 'element', type: parts.filter((p) => p.name === 'element') }
    super({ ...port, input: nested }, new primitive.View({ ...port, input: { name: 'element', type: [own] } }))
  }
}

export const display = (port: DisplayPort = {}): Child => ({ child: Display, port })
