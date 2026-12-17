import { string } from 'core/type-part'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { MediaContainer, mediaContainer } from 'catalog/html/primitives'

export const alt = {
  name: 'alt',
  type: string
} satisfies TypePart

export const imageContainer = {
  name: 'image-container',
  type: [...mediaContainer.type, alt]
} satisfies TypePart

export const imagePort = {
  input: { name: string, type: imageContainer.type }
} satisfies Port

export class Image extends Widget {
  constructor(port: Port = {}) {
    super(new MediaContainer(imageContainer, port), [], port)
  }
}
