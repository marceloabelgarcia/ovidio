import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { MathContainer } from 'catalog/math/core/math-container'
import { actions, numeric } from 'catalog/math/core/types'

export class Round extends Widget {
  constructor(port: Port = {}) {
    const rounded = { name: actions.round.verb, type: actions.round.finished }
    const own: Port = { ...port, relations: [{ trigger: rounded, triggers: [rounded] }, ...(port.relations ?? [])] }
    super(new MathContainer(numeric, own), [], own)
    const name = noun(port)?.name
    if (name) this.set(name, undefined)
  }
}
