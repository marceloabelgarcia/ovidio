import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { SampleContainer } from './container'

export class Sample extends Widget {
  constructor(port: Port = {}) {
    super(new SampleContainer(port), [], port)
    const part = noun(port)
    if (part && Array.isArray(part.type)) for (const p of part.type) this.set(p.name, undefined)
  }
}
