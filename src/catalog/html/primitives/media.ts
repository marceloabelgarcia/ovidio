import { Mother } from 'core/mother'
import { string } from 'core/type-part'
import { Port, Trigger, TypePart } from 'core/types'
import { className, element, HtmlContainer, img } from 'catalog/html/core'

export const mediaElement = {
  name: element.name,
  type: [img]
} satisfies TypePart

export const src = {
  name: 'src',
  type: string
} satisfies TypePart

export const mediaContainer = {
  name: 'media-container',
  type: [mediaElement, className, src]
} satisfies TypePart

const loading: TypePart = { name: 'loading', type: 'loading' }
export const loaded: TypePart = { name: 'loaded', type: 'loaded' }

const load: TypePart = {
  name: 'load',
  type: [loading, loaded]
}

export const failed: TypePart = { name: 'failed', type: 'failed' }

const error: TypePart = {
  name: 'error',
  type: [failed]
}

export class MediaContainer extends HtmlContainer {
  constructor(place: TypePart, port: Port = {}) {
    super(place, port)
  }

  append(_child: Mother): void {}

  protected bindRelations(): void {
    this.sense(load)
    this.sense(error)
  }

  protected sense(trigger: Trigger): void {
    const fact = trigger.name === load.name ? loaded : failed
    this.element.addEventListener(trigger.name, () => this.emit(fact))
  }
}
