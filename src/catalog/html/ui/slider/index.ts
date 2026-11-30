import { Port } from 'core/types'
import { noun } from 'core/resource'
import { Widget } from 'core/widget'
import { actions, sensing } from 'catalog/html/core/types'
import { SliderContainer } from 'catalog/html/ux/controls/slider/container'

/** Experimento: control que capta un número en un rango (el mismo dato que Input number, otro gesto). */
export class Slider extends Widget {
  static classes = ['control', 'value', 'primitive']
  static accepts = ['number']

  constructor(port: Port = {}) {
    const own = sensing(port, actions.change)
    const mother = new SliderContainer(own)
    super(mother, [], own)

    const name = noun(port)?.name
    if (name) this.set(name, Number((mother.element as HTMLInputElement).value))
  }
}
