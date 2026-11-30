import { HtmlContainer } from 'catalog/html/core/html-container'
import { Output, Port } from 'core/types'

/** Cómo se vuelve texto un valor. Lo usan los dos lugares que muestran: este y OutputContainer. */
export const show = (el: HTMLElement, content?: unknown): void => {
  el.textContent =
    content == null ? ''
    : Array.isArray(content) ? content.join(', ')
    : typeof content === 'object' ? JSON.stringify(content)
    : String(content)
}

/** <div>: muestra lo que llegue, de cualquier tipo. Es el lugar de Display cuando no tiene sustantivo. */
export class DisplayContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(document.createElement('div'), port)
  }

  /** Lee de la caja que llega y la proyecta al DOM (el DOM siempre guarda su propia copia). */
  execute(output: Output): void {
    show(this.element, output.resource?.value)
  }
}
