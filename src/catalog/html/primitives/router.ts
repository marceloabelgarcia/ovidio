import { Children } from 'core/mother'
import { noun } from 'core/resource'
import { Port, TypePart } from 'core/types'
import { Widget } from 'core/widget'
import { HtmlContainer } from 'catalog/html/core/html-container'
import { div, element } from 'catalog/html/core/type-part'

export const routerElement = {
  name: element.name,
  type: [div]
} satisfies TypePart

export const routerContainer = {
  name: 'router-container',
  type: [routerElement]
} satisfies TypePart

export class RouterContainer extends HtmlContainer {
  constructor(port: Port = {}) {
    super(routerContainer, port)
  }

  appendChildren(children: Children): Widget[] {
    const own = noun(this.port)?.name ?? ''
    const segments = location.pathname.split('/').filter(Boolean)
    const at = segments.indexOf(own)
    const next = at < 0 ? own : segments[at + 1] ?? own
    return super.appendChildren(children.filter(({ port }) => noun(port)?.name === next))
  }
}
