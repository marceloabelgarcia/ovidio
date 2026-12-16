import { HtmlContainer, parts } from 'catalog/html/core/html-container'
import { flexCol } from 'catalog/html/containers/box'
import { viewContainer } from 'catalog/html/primitives/view'
import { classList, className } from 'catalog/html/core/type-part'
import { Inner, htmlPort } from 'catalog/html/widgets/inner'
import { Children } from 'core/mother'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'

const showcaseClassList = {
  name: classList.name,
  type: [
    flexCol,
    { name: 'card', type: 'card mb-2 border-2 border-dashed border-yellow-500 w-full' }
  ]
} satisfies TypePart

export const showcaseContainer = {
  name: 'showcase-container',
  type: [...viewContainer.type, showcaseClassList]
} satisfies TypePart

export const title = {
  name: 'title',
  type: htmlPort.input.type
} satisfies TypePart

export const description = {
  name: 'description',
  type: htmlPort.input.type
} satisfies TypePart

const titleClass = {
  name: className.name,
  type: 'card-title text-2xl'
} satisfies TypePart

const descriptionClass = {
  name: className.name,
  type: 'opacity-70'
} satisfies TypePart

export class ExampleContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(showcaseContainer, port)
  }

  appendChildren(children: Children): Widget[] {
    const [titlePart, descriptionPart] = parts(noun(this.port))
    return super.appendChildren([
      { child: Inner, port: { ...htmlPort, input: { name: title.name, type: [titleClass, ...parts(titlePart)] } } },
      { child: Inner, port: { ...htmlPort, input: { name: description.name, type: [descriptionClass, ...parts(descriptionPart)] } } },
      ...children,
    ])
  }
}
