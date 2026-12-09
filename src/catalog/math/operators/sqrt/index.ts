import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { MathContainer } from 'catalog/math/core/math-container'
import { actions, numeric } from 'catalog/math/core/types'

export class Sqrt extends Widget {
  constructor(port: Port = {}) {
    const rooted = { name: actions.sqrt.verb, type: actions.sqrt.finished }
    const identity = { name: actions.sqrt.finished, type: [rooted] }
    const relations = Array.isArray(port.relations?.type) ? port.relations.type : []
    const own: Port = { ...port, relations: { name: 'relation', type: [identity, ...relations] } }
    super(new MathContainer(numeric, own), [], own)
    const name = noun(port)?.name
    if (name) this.set(name, undefined)
  }
}
