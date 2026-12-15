import { HtmlContainer } from 'catalog/html/core/html-container'
import { flexCol } from 'catalog/html/containers/box'
import { viewContainer } from 'catalog/html/primitives/view'
import { classList } from 'catalog/html/core/type-part'
import { Inner, innerPort } from 'catalog/html/widgets/inner'
import { Children } from 'core/mother'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

const showcaseClassList = {
  name: classList.name,
  type: [flexCol, { name: 'border', type: 'mb-2 border-2 border-dashed border-yellow-500' }]
} satisfies TypePart

export const showcaseContainer = {
  name: 'showcase-container',
  type: [...viewContainer.type, showcaseClassList]
} satisfies TypePart

export class ExampleContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(showcaseContainer, port)
  }

  appendChildren(children: Children): Widget[] {
    const part = noun(this.port)
    const [title, description] = Array.isArray(part?.type) ? part.type : []
    return super.appendChildren([
      { child: Inner, port: { ...innerPort, input: title } },
      { child: Inner, port: { ...innerPort, input: description } },
      ...children
    ])
  }
}
