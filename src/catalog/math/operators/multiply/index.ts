import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { MathContainer } from 'catalog/math/core/math-container'
import { actions, numeric } from 'catalog/math/core/types'

export class Multiply extends Widget {
  constructor(port: Port = {}) {
    const multiplied = { name: actions.multiply.verb, type: actions.multiply.finished }
    const own: Port = { ...port, relations: [{ trigger: multiplied, triggers: [multiplied] }, ...(port.relations ?? [])] }
    super(new MathContainer(numeric, own), [], own)
    const name = noun(port)?.name
    if (name) this.set(name, undefined)
  }
}
