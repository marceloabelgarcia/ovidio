import { Port, Trigger, TypePart } from 'core/types'
import { button, element, html, HtmlContainer, text } from 'catalog/html/core'

export const buttonElement = {
  name: element.name,
  type: [button]
} satisfies TypePart

export const buttonContainer = {
  name: 'button-container',
  type: [buttonElement, text, html]
} satisfies TypePart

const press: TypePart = { name: 'press', type: 'press' }
export const released: TypePart = { name: 'released', type: 'released' }

const click: TypePart = {
  name: 'click',
  type: [press, released]
}

export class ButtonContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(buttonContainer, port)
  }

  protected bindRelations(): void {
    this.sense(click)
  }

  protected sense(trigger: Trigger): void {
    const el = this.element as HTMLButtonElement
    el.addEventListener(trigger.name, () => this.emit(released))
  }
}

export const can = {
  name: 'can',
  type: []
} as const satisfies TypePart

export const buttonCan = {
  ...can,
  type: [click]
} satisfies TypePart
