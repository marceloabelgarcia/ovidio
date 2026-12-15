import { HtmlContainer } from 'catalog/html/core/html-container'
import { boxClass, boxContainer, flexCol } from 'catalog/html/containers/box'
import { Port, TypePart } from 'core/types'

const col = {
  name: boxClass.name,
  type: flexCol.name
} satisfies TypePart


const showcaseStyle = {
  name: boxClass.name,
  type: 'border-4 border-yellow-500 gap-2 p-2'
} satisfies TypePart

 
export const showcaseClass = {
    name: 'class',
    type: [showcaseStyle]
} satisfies TypePart


export const showcasePort = {
    name: 'showcase-container',
    type: [...boxContainer.type, showcaseClass]
} satisfies TypePart

export class ExampleContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(showcasePort, port )
  }
}
