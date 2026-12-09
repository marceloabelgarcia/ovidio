import { HtmlBreakdown } from 'catalog/html/core/html-container'
import type { Children } from 'core/mother'
import type { Widget } from 'core/widget'
import { Port, TypePart } from 'core/types'
import { noun } from 'core/resource'

const ul: TypePart = { name: 'ul', type: [] }

export class TrailContainer extends HtmlBreakdown {
  private readonly path = location.pathname.replace(/\/$/, '') || '/'

  constructor(port: Port = {}) {
    super({ name: 'element', type: [ul] }, port)
  }

  appendChildren(children: Children): Widget[] {
    const fits = (name?: string) => !!name && (name === '/' || name === this.path || this.path.startsWith(`${name}/`))
    return super.appendChildren(children.filter(({ port }) => fits(noun(port)?.name)))
  }
}
