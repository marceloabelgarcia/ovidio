import { HtmlContainer } from 'catalog/html/core/html-container'
import { boxContainer } from 'catalog/html/containers/box'
import { className } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'

export const showcaseStyle = { name: 'showcase', type: 'border-4 border-yellow-500 gap-2 p-2' } satisfies TypePart

export const showcaseClass = {
  name: className.name,
  type: [showcaseStyle]
} satisfies TypePart

export const showcaseContainer = {
  name: 'showcase-container',
  type: [...boxContainer.type, showcaseClass]
} satisfies TypePart

export class ExampleContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(showcaseContainer, port)
  }
}
