import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port, Action, TypePart } from 'core/types'

const btn: TypePart = { name: 'class', type: 'btn btn-primary' }

export class ButtonContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super({ name: 'button', type: [btn] }, port)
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
