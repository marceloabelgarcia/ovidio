import { HtmlContainer } from 'catalog/html/core/html-container'
import { Output, Port } from 'core/types'
import { noun } from 'core/resource'

export class OutputContainer extends HtmlContainer {
  /** Tipo que muestra (si port.input es TypePart); sin name muestra lo que llegue. */
  readonly name?: string

  constructor(port: Port = {}) {
    const part = noun(port)
    let output: HTMLElement

    if (part) {
      const el = document.createElement('output')
      el.name = part.name
      el.className = 'block min-h-10 px-3 py-2 border border-dashed border-neutral-400'
      output = el
    } else {
      output = document.createElement('div')
    }

    super(output, port)
    this.name = part?.name
  }

  show(el: HTMLElement, content?: unknown): void {
    el.textContent =
      content == null ? ''
      : Array.isArray(content) ? content.join(', ')
      : typeof content === 'object' ? JSON.stringify(content)
      : String(content)
  }

  /** Lee de la caja que llega y la proyecta al DOM (el DOM siempre guarda su propia copia). */
  execute(output: Output): void {
    if (this.name && output.resource?.type !== this.name) return
    this.show(this.element, output.resource?.value)
  }
}
