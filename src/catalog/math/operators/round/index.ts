import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { MathContainer } from 'catalog/math/core/math-container'
import { actions, numeric } from 'catalog/math/core/types'

export class Round extends Widget {
  constructor(port: Port = {}) {
    const rounded = { name: actions.round.verb, type: actions.round.finished }
    const identity = { name: actions.round.finished, type: [rounded] }
    const relations = Array.isArray(port.relations?.type) ? port.relations.type : []
    const own: Port = { ...port, relations: { name: 'relation', type: [identity, ...relations] } }
    super(new MathContainer(numeric, own), [], own)
    const name = noun(port)?.name
    if (name) this.set(name, undefined)
  }
}
