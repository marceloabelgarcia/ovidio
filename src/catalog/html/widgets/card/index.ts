import { Breakdown } from 'core/breakdown'
import { Port, TypePart } from 'core/types'
import { classList } from 'catalog/html/core'
import { ViewContainer, viewContainer } from 'catalog/html/primitives'
import { Fieldset, fieldsetPort } from 'catalog/html/widgets/fieldset'

const cardClassList = {
  name: classList.name,
  type: [{ name: 'card', type: 'card flex flex-col gap-2 p-3 border border-base-300' }]
} satisfies TypePart

export const cardContainer = {
  name: 'card-container',
  type: [...viewContainer.type, cardClassList]
} satisfies TypePart

export const cardPort = {
  ...fieldsetPort
} satisfies Port

export class Card extends Breakdown {
  static leaf = Fieldset

  constructor(port: Port = {}) {
    super(port, new ViewContainer(cardContainer, port))
  }
}
