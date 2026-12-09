import { HtmlContainer } from 'catalog/html/core/html-container'
import { Port, Trigger, TypePart } from 'core/types'

const btn: TypePart = { name: 'class', type: 'btn btn-primary' }

const button: TypePart = { name: 'button', type: [btn] }

export class ButtonContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super({ name: 'element', type: [button] }, port)
  }

  /** Escucha la acción del DOM y la cuenta conjugada: el click pasó → 'released'. El jefe la traduce. */
  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLButtonElement
    el.addEventListener(trigger.name, ($event) => {
      // pendiente (etapa catálogos): el valor es un elemento del DOM, la realidad viajando
      // dentro de la cadena; y 'button' no es un TypePart

      this.emit(trigger, { type: 'button', value: $event.target })
    })
  }
}
