import { Mother } from 'core/mother'
import { noun } from 'core/resource'
import { Output } from 'core/types'

export class MemoryContainer extends Mother {
  append(_child: Mother): void {}

  execute(output: Output): void {
    const name = noun(this.port)?.name
    const widget = this.widget
    if (!name || !widget) return
    this.emit({ action: output.event.trigger.action, state: 'finished' }, widget.ref(name))
  }
}
