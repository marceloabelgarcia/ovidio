import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { actions, sensing } from 'catalog/html/core/types'
import { ToggleContainer } from 'catalog/html/core/primitives/toggle'

/** Experimento: control que capta un boolean. */
export class Toggle extends Widget {
  constructor(port: Port = {}) {
    const own = sensing(port, actions.change)
    const mother = new ToggleContainer(own)
    super(mother, [], own)

    const name = noun(port)?.name
    if (name) this.set(name, (mother.element as HTMLInputElement).checked)
  }
}
