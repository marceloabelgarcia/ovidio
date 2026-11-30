import { HtmlContainer } from 'catalog/html/core/html-container'
import { show } from 'catalog/html/ux/display/container'
import { Output, Port } from 'core/types'
import { noun } from 'core/resource'

/** <output>: muestra el valor de su sustantivo; lo que llegue de otro tipo no lo toca. */
export class OutputContainer extends HtmlContainer {
  /** El tipo que muestra: el name de su sustantivo. */
  readonly name: string

  constructor(port: Port = {}) {
    const el = document.createElement('output')
    el.name = noun(port)?.name ?? ''
    el.className = 'block min-h-10 px-3 py-2 border border-dashed border-neutral-400'
    super(el, port)
    this.name = el.name
  }

  /** Lee de la caja que llega y la proyecta al DOM (el DOM siempre guarda su propia copia). */
  execute(output: Output): void {
    if (output.resource?.type !== this.name) return
    show(this.element, output.resource?.value)
  }
}
