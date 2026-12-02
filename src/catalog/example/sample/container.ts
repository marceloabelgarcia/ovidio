import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output } from 'core/types'
import { actions } from 'catalog/example/types'

export class SampleContainer extends Mother {
  append(_child: Mother): void {}

  execute(_output: Output): void {
    const part = noun(this.port)
    const widget = this.widget
    if (!part || !widget || !Array.isArray(part.type)) return
    for (const p of part.type) this.emit({ action: actions.sample, state: 'finished' }, widget.ref(p.name))
  }
}
