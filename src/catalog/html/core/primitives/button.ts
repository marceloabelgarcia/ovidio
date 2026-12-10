import { HtmlContainer } from 'catalog/html/core/html-container'
import { button } from 'catalog/html/core/type-part'
import { Port, Trigger } from 'core/types'


export class ButtonContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(
      { name: 'element', 
        type: [button] 
      }, port)
  }

  /** Escucha la acción del DOM y la cuenta conjugada: el click pasó → 'released'. El jefe la traduce. */
  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLButtonElement

    el.addEventListener(trigger.name, ($event) => {
      console.log(trigger)
      // pendiente (etapa catálogos): el valor es un elemento del DOM, la realidad viajando
      // dentro de la cadena; y 'button' no es un TypePart

      this.emit(trigger, { type: 'button', value: $event.target })
    })
  }
}
