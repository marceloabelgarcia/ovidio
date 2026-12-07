import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output } from 'core/types'
import { actions } from 'catalog/services/core/types'

export class MemoryContainer extends Mother {
  append(_child: Mother): void {}

  execute(output: Output): void {
    const name = noun(this.port)?.name
    const widget = this.widget
    const action = actions[output.event.trigger.name]
    if (!name || !widget || !action) return
    this.emit({ name: action.verb, type: action.finished }, widget.ref(name))
  }
}
