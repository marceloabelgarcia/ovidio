import { Breakdown } from 'core/breakdown'
import { noun } from 'core/resource'
import { item, number, string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { text } from 'catalog/html/core'
import { ListContainer, loaded, MockContainer, set } from 'catalog/html/primitives'
import { description, ExampleContainer, title } from 'catalog/html/containers'
import { Card, cardPort } from './'

const name: TypePart = { name: 'name', type: string }
const door: TypePart = { name: 'door', type: number }
const street: TypePart = { name: 'street', type: [name, door] }
const city: TypePart = { name: 'city', type: string }
const state: TypePart = { name: 'state', type: string }
const zip: TypePart = { name: 'zip', type: string }

const address: TypePart = {
  name: 'address',
  type: [street, city, state, zip]
}

const centro: TypePart = {
  name: 'address/1',
  type: address.type
}

const rambla: TypePart = {
  name: 'address/2',
  type: address.type
}

const anyAddress: TypePart = {
  ...item,
  type: address.type
}

const addresses: TypePart = {
  name: 'addresses',
  type: [anyAddress]
}

const setWhenLoaded: TypePart = {
  ...set, type: [loaded]
}

class LoadedCard extends Widget {
  constructor(port: Port = {}) {
    super(new MockContainer(port), [
      { child: Card, port: { ...cardPort, input: noun(port), trigger: { ...cardPort.trigger, type: [setWhenLoaded] } } },
    ], port)
  }
}

class Cards extends Breakdown {
  static leaf = Card

  constructor(port: Port = {}) {
    super(port, new ListContainer(port))
  }
}

class LoadedCards extends Widget {
  constructor(port: Port = {}) {
    super(new MockContainer(port), [
      { child: Cards, port: { ...cardPort, input: noun(port), trigger: { ...cardPort.trigger, type: [setWhenLoaded] } } },
    ], port)
  }
}

class Addresses extends Widget {
  constructor(port: Port = {}) {
    super(new ListContainer(port), [
      { child: LoadedCard, port: { input: centro } },
      { child: LoadedCard, port: { input: rambla } },
    ], port)
  }
}

export const cardPage: TypePart = {
  name: 'card',
  type: [
    { ...title, type: [{ ...text, type: 'Card' }] },
    { ...description, type: [{ ...text, type: 'Arriba, una lista estática: cada card nace dentro de un mock de su misma especie, que la llena al cargar. Abajo, una lista que crece en vida: el mock trae las direcciones y Breakdown da a luz una card por cada una.' }] }
  ]
}

export class CardExample extends Widget {
  constructor(port: Port = {}) {
    super(new ExampleContainer(port), [
      { child: Addresses },
      { child: LoadedCards, port: { input: addresses } },
    ], port)
  }
}
