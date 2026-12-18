import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { div, element, HtmlContainer } from 'catalog/html/core'
import { failed, loaded } from './media'

const centro = {
  street: { name: 'Av. 18 de Julio', door: 1234 },
  city: 'Montevideo',
  state: 'Montevideo',
  zip: '11100'
}

const rambla = {
  street: { name: 'Rambla Williman', door: 560 },
  city: 'Punta del Este',
  state: 'Maldonado',
  zip: '20100'
}

const colonia = {
  street: { name: 'Calle de la Playa', door: 87 },
  city: 'Colonia del Sacramento',
  state: 'Colonia',
  zip: '70000'
}

const salto = {
  street: { name: 'Calle Uruguay', door: 450 },
  city: 'Salto',
  state: 'Salto',
  zip: '50000'
}

const catalog = new Map<string, unknown>([
  ['address', centro],
  ['address/1', centro],
  ['address/2', rambla],
  ['address/3', colonia],
  ['addresses', [centro, rambla, colonia, salto]]
])

export const mockElement = {
  name: element.name,
  type: [div]
} satisfies TypePart

export const mockContainer = {
  name: 'mock-container',
  type: [mockElement]
} satisfies TypePart

export class MockContainer extends HtmlContainer {
  readonly name: string

  constructor(port: Port = {}) {
    super(mockContainer, port)
    this.name = noun(port)?.name ?? ''
  }

  protected bindRelations(): void {
    queueMicrotask(() => this.load())
  }

  protected load(): void {
    const widget = this.widget
    if (!widget) return
    if (!catalog.has(this.name)) return this.emit(failed)
    widget.set(this.name, catalog.get(this.name))
    this.emit(loaded, widget.ref(this.name))
  }
}
