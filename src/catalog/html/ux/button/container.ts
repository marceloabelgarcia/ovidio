import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port, Action } from 'core/types'
import { noun } from 'core/resource'

export class ButtonContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    const button = document.createElement('button')
    if (!noun(port)) button.textContent = 'Click me' // con noun, el contenido son sus hijos (el slot)
    button.className = 'btn btn-primary'

    super(button, port)
  }

  /** Escucha la acción del DOM y la cuenta conjugada: el click pasó → 'released'. El jefe la traduce. */
  protected sense(action: Action): void {
    const el = this.element as HTMLButtonElement
    el.addEventListener(action.verb, ($event) => {
      // pendiente (etapa catálogos): el valor es un elemento del DOM, la realidad viajando
      // dentro de la cadena; y 'button' no es un TypePart
      this.emit({ action, state: 'finished' }, { type: 'button', value: $event.target })
    })
  }
}
