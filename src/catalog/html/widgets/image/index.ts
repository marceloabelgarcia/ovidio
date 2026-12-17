import { string } from 'core/type-part'
import { Port } from 'core/types'
import { Widget } from 'core/widget'
import { ImageContainer, imageContainer } from 'catalog/html/primitives/image'

export const imagePort = {
  input: { name: string, type: imageContainer.type }
} satisfies Port

export class Image extends Widget {
  constructor(port: Port = {}) {
    super(new ImageContainer(port), [], port)
  }
}
