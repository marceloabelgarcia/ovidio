import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { MarketContainer } from 'catalog/market/core'

export const greetContainer = {
  name: 'greet-container',
  type: []
} satisfies TypePart

export const greeted: TypePart = { name: 'greeted', type: 'greeted' }

export const greet = {
  name: 'greet',
  type: []
} as const satisfies TypePart

export class GreetContainer extends MarketContainer {
  constructor(port: Port = {}) {
    super(greetContainer, port)
  }

  execute(): void {
    const part = noun(this.port)
    const widget = this.widget
    if (!part || !widget) return
    widget.set(part.name, part.type)
    this.emit(greeted, widget.ref(part.name))
  }
}
