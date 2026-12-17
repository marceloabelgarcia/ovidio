import { Children } from 'core/mother'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { classList, className, h2, HtmlContainer, p, parts } from 'catalog/html/core'
import { phraseElement, viewContainer } from 'catalog/html/primitives'
import { flexCol } from 'catalog/html/containers/box'
import { Phrase, phrasePort, textPort } from 'catalog/html/widgets'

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
  type: textPort.input.type
} satisfies TypePart

export const description = {
  name: 'description',
  type: textPort.input.type
} satisfies TypePart

const titleElement = {
  name: phraseElement.name,
  type: h2.name
} satisfies TypePart

const descriptionElement = {
  name: phraseElement.name,
  type: p.name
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
      { child: Phrase, port: { ...phrasePort, input: { name: title.name, type: [titleElement, titleClass, ...parts(titlePart)] } } },
      { child: Phrase, port: { ...phrasePort, input: { name: description.name, type: [descriptionElement, descriptionClass, ...parts(descriptionPart)] } } },
      ...children,
    ])
  }
}
