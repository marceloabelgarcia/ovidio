import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { MathContainer } from 'catalog/math/core/math-container'
import { actions, numeric } from 'catalog/math/core/types'

export class Multiply extends Widget {
  constructor(port: Port = {}) {
    const multiplied = { name: actions.multiply.verb, type: actions.multiply.finished }
    const identity = { name: actions.multiply.finished, type: [multiplied] }
    const relations = Array.isArray(port.relations?.type) ? port.relations.type : []
    const own: Port = { ...port, relations: { name: 'relation', type: [identity, ...relations] } }
    super(new MathContainer(numeric, own), [], own)
    const name = noun(port)?.name
    if (name) this.set(name, undefined)
  }
}
