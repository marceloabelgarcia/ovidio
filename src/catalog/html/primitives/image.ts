import { Mother } from 'core/mother'
import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { className, element, HtmlContainer, img } from 'catalog/html/core'

export const imageElement = {
  name: element.name,
  type: [img]
} satisfies TypePart

export const src = {
  name: 'src',
  type: string
} satisfies TypePart

export const alt = {
  name: 'alt',
  type: string
} satisfies TypePart

export const imageContainer = {
  name: 'image-container',
  type: [imageElement, className, src, alt]
} satisfies TypePart

export class ImageContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(imageContainer, port)
  }

  append(_child: Mother): void {}
}
