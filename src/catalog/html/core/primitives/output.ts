import { HtmlContainer } from 'catalog/html/core/html-container'
import { Output, Port, TypePart } from 'core/types'
import { noun } from 'core/resource'

const show = (el: HTMLElement, content?: unknown): void => {
  el.textContent =
    content == null ? ''
    : Array.isArray(content) ? content.join(', ')
    : typeof content === 'object' ? JSON.stringify(content)
    : String(content)
}

/** <output>: muestra el valor de su sustantivo; lo que llegue de otro tipo no lo toca. */
export class OutputContainer extends HtmlContainer {
  /** El tipo que muestra: el name de su sustantivo. */
  readonly name: string

  constructor(port: Port = {}) {
    const name = noun(port)?.name ?? ''
    const output: TypePart = { name: 'output', type: [
      { name: 'name', type: name },
      { name: 'class', type: 'block min-h-10 px-3 py-2 border border-dashed border-neutral-400' },
    ] }
    super({ name: 'element', type: [output] }, port)
    this.name = name
  }

  /** Lee de la caja que llega y la proyecta al DOM (el DOM siempre guarda su propia copia). */
  execute(output: Output): void {
    if (output.resource?.type !== this.name) return
    show(this.element, output.resource?.value)
  }
}
