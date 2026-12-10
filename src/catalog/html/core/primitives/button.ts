import { HtmlContainer } from 'catalog/html/core/html-container'
import { button, element } from 'catalog/html/core/type-part'
import { Port, Trigger, TypePart } from 'core/types'

export const buttonElement = {
  name: element.name,
  type: [button]
} satisfies TypePart

export const buttonContainer = {
  name: 'button-container',
  type: [buttonElement]
} satisfies TypePart

export class ButtonContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(buttonContainer, port)
  }

  /** Escucha la acción del DOM y la cuenta conjugada: el click pasó → 'released'. El jefe la traduce. */
  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLButtonElement

    el.addEventListener(trigger.name, () => {
      console.log(trigger)
      this.emit(trigger)
    })
  }
}
