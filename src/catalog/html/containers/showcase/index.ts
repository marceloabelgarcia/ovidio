import { HtmlContainer } from 'catalog/html/core/html-container'
import { flexRow } from 'catalog/html/containers/box'
import { viewContainer } from 'catalog/html/primitives/view'
import { classList } from 'catalog/html/core/type-part'
import { Port, TypePart } from 'core/types'

const showcaseClassList = {
  name: classList.name,
  type: [flexRow, { name: 'border', type: 'mb-2 border-2 border-dashed border-yellow-500' }]
} satisfies TypePart

export const showcaseContainer = {
  name: 'showcase-container',
  type: [...viewContainer.type, showcaseClassList]
} satisfies TypePart

export class ExampleContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(showcaseContainer, port)
  }
}
