import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { actions, sensing } from 'catalog/html/core/types'
import { ToggleContainer } from 'catalog/html/ux/controls/toggle/container'

/** Experimento: control que capta un boolean. */
export class Toggle extends Widget {
  static classes = ['control', 'value', 'primitive']
  static accepts = ['boolean']

  constructor(port: Port = {}) {
    const own = sensing(port, actions.change)
    const mother = new ToggleContainer(own)
    super(mother, [], own)

    const name = noun(port)?.name
    if (name) this.set(name, (mother.element as HTMLInputElement).checked)
  }
}
