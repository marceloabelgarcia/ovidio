import { HtmlContainer } from 'catalog/html/core/html-container'
import { flexCol } from 'catalog/html/containers/box'
import { viewContainer } from 'catalog/html/primitives/view'
import { classList, element, h2, p, text } from 'catalog/html/core/type-part'
import { Inner, innerPort } from 'catalog/html/widgets/inner'
import { Children } from 'core/mother'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

const showcaseClassList = {
  name: classList.name,
  type: [
    flexCol,
    { name: 'card', type: 'card mb-2 border-2 border-dashed border-yellow-500' },
    { name: 'header', type: '[&>h2]:card-title [&>p]:opacity-70' }
  ]
} satisfies TypePart

export const showcaseContainer = {
  name: 'showcase-container',
  type: [...viewContainer.type, showcaseClassList]
} satisfies TypePart

const wrap = (word: TypePart | undefined, chosen: TypePart): TypePart | undefined =>
  word && { name: word.name, type: [{ name: element.name, type: chosen.name }, { ...text, type: word.type }] }

export class ExampleContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(showcaseContainer, port)
  }

  appendChildren(children: Children): Widget[] {
    const part = noun(this.port)
    const [title, description] = Array.isArray(part?.type) ? part.type : []
    return super.appendChildren([
      { child: Inner, port: { ...innerPort, input: wrap(title, h2) } },
      { child: Inner, port: { ...innerPort, input: wrap(description, p) } },
      ...children
    ])
  }
}
