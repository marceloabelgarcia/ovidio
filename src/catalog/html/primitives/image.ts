import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { className, element, img } from 'catalog/html/core/type-part'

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
}
