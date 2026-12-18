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

const help_you: TypePart = {
  name: 'help',
  type: 'accept'
}

const fix_you: TypePart = {
  name: 'fix',
  type: 'work'
}
export const i_can: TypePart = {
  name: 'can',
  type: [
    help_you,
    fix_you
  ]
}